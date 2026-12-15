# Bilder für WordPress.org

Fertige Dateien eine Ebene höher – gehören ins SVN-Verzeichnis `assets/` auf WordPress.org, nicht ins Plugin-ZIP:
`banner-1544x500.png`, `banner-772x250.png` (Englisch) und `…-de_DE.png` (Deutsch), `icon-128x128.png`, `icon-256x256.png`, `icon.svg`, `screenshot-1.png` bis `screenshot-6.png` (Reihenfolge wie in der readme.txt).

Banner und Icon: `banner-en.html`, `banner-de.html`, `icon.svg` – mit Chrome headless gerendert (1544×500, 772×250 durch Verkleinern), im selben Stil wie Speisekarte, Team und Diagramm-Block. Fotos aus der Pottbohne-Demo.

Screenshots: ddev-Testumgebung `wp-speisekarte` (Kadence, Englisch), Plugin dort per `.ddev/docker-compose.weitere-plugins.yaml` eingehängt.
1. Beispielseiten anlegen: `beispielseiten.php` nach `wordpress/tl-src/` kopieren (mit den Fotos `roesterei`, `rohkaffee`, `cafe`, `kurs`, `buero` aus `wp-demo-pottbohne/seed/images/szenen/`), dann
   `ddev wp eval 'require_once ABSPATH."wp-admin/includes/media.php"; require_once ABSPATH."wp-admin/includes/file.php"; require_once ABSPATH."wp-admin/includes/image.php"; require ABSPATH."tl-src/beispielseiten.php";'`
2. Für die Editor-Bilder Anmelde-Cookies der lokalen Umgebung in `cookies.txt` neben `screenshots.cjs` schreiben (nicht einchecken):
   `ddev wp eval 'foreach(["logged_in","secure_auth"] as $s){ echo $s,"=", wp_generate_auth_cookie(1, time()+7200, $s), "\n"; } echo "LOGGED_IN_COOKIE=",LOGGED_IN_COOKIE,"\nSECURE_AUTH_COOKIE=",SECURE_AUTH_COOKIE,"\n";' > cookies.txt`
3. `node screenshots.cjs` (Playwright aus `esecom-timeline/node_modules`, Chrome unter /usr/bin/google-chrome). Die Dateien s1…s6 werden zu screenshot-1, -2, -5, -4… wie in der readme.txt: s1→1, s2→2, s5→3, s3→4, s4→5, s6→6.
