#!/bin/sh
# Ставит в index.html ?v=<хэш> у css/site.css и js/site.js — чтобы браузер брал новую версию сразу после правки.
# Запускать после изменения css/site.css или js/site.js (перед коммитом).
cd "$(dirname "$0")/.." || exit 1
c=$(md5sum css/site.css | cut -c1-8); j=$(md5sum js/site.js | cut -c1-8)
sed -i -E "s#css/site\.css(\?v=[0-9a-f]*)?\"#css/site.css?v=$c\"#; s#js/site\.js(\?v=[0-9a-f]*)?\"#js/site.js?v=$j\"#" index.html
echo "css v=$c, js v=$j"
