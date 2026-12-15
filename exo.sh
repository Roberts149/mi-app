set -e
# Reproductor integrado (Media3). Se ejecuta DESPUES de vlc.sh
J=$(find android/app/src/main/java -name MainActivity.java)
D=$(dirname "$J")
P=$(grep '^package' "$J")
{ echo "$P"; cat exo/PlayerActivity.java; } > "$D/PlayerActivity.java"

# Manifest: registrar la pantalla del reproductor
python3 - <<'PY'
p = "android/app/src/main/AndroidManifest.xml"
s = open(p, encoding="utf-8").read()
act = ('<activity android:name=".PlayerActivity" android:exported="false" '
       'android:screenOrientation="sensorLandscape" '
       'android:configChanges="orientation|screenSize|keyboardHidden|smallestScreenSize|screenLayout|uiMode" '
       'android:theme="@android:style/Theme.Black.NoTitleBar.Fullscreen" />\n    ')
assert "</application>" in s and "PlayerActivity" not in s
s = s.replace("</application>", act + "</application>", 1)
open(p, "w", encoding="utf-8").write(s)
PY
grep -q 'PlayerActivity' android/app/src/main/AndroidManifest.xml

# Dependencias Media3 1.4.1
cat >> android/app/build.gradle <<'GR'

dependencies {
  implementation "androidx.media3:media3-exoplayer:1.4.1"
  implementation "androidx.media3:media3-exoplayer-hls:1.4.1"
  implementation "androidx.media3:media3-ui:1.4.1"
}
GR
grep -q 'media3-ui:1.4.1' android/app/build.gradle

# MainActivity: si el reproductor elegido es "Integrado", abre PlayerActivity
python3 - "$J" <<'PY'
import sys
p = sys.argv[1]
s = open(p, encoding="utf-8").read()
ancla = 'String elegido = pref.contains("nova")'
metodo = '''private void abrirIntegrado(String url) {
    getBridge().getWebView().evaluateJavascript(
        "(function(){var t=document.getElementById('pt');return (t&&t.textContent||'').trim()})()", r -> {
      String t = "";
      try {
        if (r != null && !r.equals("null")) t = new org.json.JSONArray("[" + r + "]").getString(0);
      } catch (Exception ex) {
        t = "";
      }
      Intent n = new Intent(this, PlayerActivity.class);
      n.putExtra("url", url);
      n.putExtra("titulo", t);
      startActivity(n);
    });
  }

  private void aviso(String texto)'''
assert s.count(ancla) == 1 and s.count("private void aviso(String texto)") == 1
s = s.replace(ancla, 'if (pref.contains("exo")) { abrirIntegrado(url); return; }\n              ' + ancla, 1)
s = s.replace("private void aviso(String texto)", metodo, 1)
open(p, "w", encoding="utf-8").write(s)
PY
grep -q 'abrirIntegrado(url)' "$J"
echo "Reproductor integrado agregado"
