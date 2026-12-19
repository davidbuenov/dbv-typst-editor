#!/usr/bin/env bash
# =============================================================================
# DBV Typst Editor — Prepara y prueba la receta de Arch para una versión
# Copyright (c) 2026 David Bueno Vallejo
# Licensed under the MIT License. See LICENSE for details.
# Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
# =============================================================================
#
# Uso, como root en un Arch limpio (contenedor `archlinux`):
#   packaging/arch/make-recipe.sh <X.Y.Z> <carpeta-de-salida>
#
# Deja en la salida `dbv-typst-editor-bin.tar.gz` (PKGBUILD, .SRCINFO y .desktop)
# solo si el paquete se construye, se instala junto a los `typst` y `tinymist` de
# Arch, arranca los suyos y se desinstala sin dejar nada.
#
# @spec RF-138
set -euo pipefail

version="${1:?falta la versión}"
out="${2:?falta la carpeta de salida}"
here="$(cd "$(dirname "$0")" && pwd)"
name=dbv-typst-editor-bin

# La versión acaba dentro de un PKGBUILD, que es un script que otros ejecutan.
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "::error::Versión no válida: $version" >&2; exit 1; }

pacman -Syu --noconfirm --needed base-devel pacman-contrib namcap typst tinymist webkit2gtk-4.1 gtk3 desktop-file-utils >/dev/null

# makepkg se niega a correr como root.
id builder >/dev/null 2>&1 || useradd -m builder
work="$(mktemp -d)"
mkdir "$work/$name"
cp "$here/PKGBUILD" "$here/dbv-typst-editor.desktop" "$work/$name/"
chown -R builder "$work"
as_builder() { (cd "$work/$name" && runuser -u builder -- "$@"); }

sed -i "s/^pkgver=.*/pkgver=$version/; s/^pkgrel=.*/pkgrel=1/" "$work/$name/PKGBUILD"
as_builder updpkgsums
as_builder makepkg --noconfirm
as_builder makepkg --printsrcinfo > "$work/$name/.SRCINFO"
grep -q "pkgver = $version" "$work/$name/.SRCINFO"
! grep -q SKIP "$work/$name/PKGBUILD"

package="$(ls "$work/$name"/*.pkg.tar.zst)"
namcap "$work/$name/PKGBUILD" "$package" | tee "$work/namcap"
if grep -q ' E: ' "$work/namcap"; then echo '::error::namcap da errores' >&2; exit 1; fi

# Lo que Arch regenera al instalar cualquier aplicación no es un resto nuestro.
listing() { find /usr /opt -xdev -not -name '*.cache' | sort; }
listing > "$work/before"
arch_tools="$(sha256sum /usr/bin/typst /usr/bin/tinymist)"
pacman -U --noconfirm "$package"
[[ "$arch_tools" == "$(sha256sum /usr/bin/typst /usr/bin/tinymist)" ]]
desktop-file-validate /usr/share/applications/dbv-typst-editor.desktop
for sidecar in typst tinymist; do "/usr/lib/dbv-typst-editor/$sidecar" --version >/dev/null; done
[[ "$(readlink -f /usr/bin/dbv-typst-editor)" == /usr/lib/dbv-typst-editor/dbv-typst-editor ]]
[[ -d '/usr/lib/DBV Typst Editor/_up_/templates' ]]
# El ejecutable carga todas sus bibliotecas en este Arch.
if ldd /usr/lib/dbv-typst-editor/dbv-typst-editor | grep 'not found'; then exit 1; fi
pacman -R --noconfirm "$name"
listing | diff "$work/before" -

mkdir -p "$out"
tar -C "$work" -czf "$out/$name.tar.gz" --owner=0 --group=0 "$name/PKGBUILD" "$name/.SRCINFO" "$name/dbv-typst-editor.desktop"
echo "Receta lista: $out/$name.tar.gz"
