<<<<<<< HEAD
# B.L.A.S.T. — Build Guide

## FIRST TIME (new machine):
npm install
npm run build
npx cap add android
node inject-speech.cjs
npx cap sync android
npx cap open android

## SUBSEQUENT BUILDS (android folder already exists):
npm install
npm run build
npx cap sync android
npx cap open android

## IN ANDROID STUDIO:
- Click "Use JVM 17" if prompted
- Wait for Gradle sync (bottom progress bar)
- Click green Run ▶ button → select your phone

## AFTER INSTALLING ON PHONE:
Settings → Apps → B.L.A.S.T. → Permissions → Microphone → ALLOW
Also needs WiFi or mobile data for voice recognition

## Teacher Dashboard PIN: 1234
=======
# Blast
>>>>>>> c094ba73727b2134ddd5392498bdcae5b4ae81d4
