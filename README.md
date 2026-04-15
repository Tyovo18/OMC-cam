# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## 📱 Features

- **Camera integration** with VisionCamera (take photos, preview)
- **Dark/Light theme** with Context API
- **Tab navigation** with Expo Router
- **TypeScript** support

## Get started

1. Install dependencies

   ```bash
   bun install
   ```

2. Start the app

   ```bash
   bunx expo start --clear
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## 📸 Camera Integration (VisionCamera)

This project uses **VisionCamera** for native camera functionality. Since VisionCamera requires native code, **Expo Go does NOT support it**.

### First time setup (development build)

You need to create a development build to use the camera:

```bash
# Prebuild native files
bunx expo prebuild --clean

# Build the APK (Android)
cd android
./gradlew assembleDebug
```

The APK will be at: `android/app/build/outputs/apk/debug/app-debug.apk`

1. Transfer the APK to your phone
2. Install it (allow installations from unknown sources)
3. The app will be called "Mobile App"

### Daily development

Once the app is installed on your phone:

1. Start the Expo server:
   ```bash
   bunx expo start --tunnel --clear
   ```

2. Open the **"Mobile App"** on your phone (NOT Expo Go)

3. Scan the QR code displayed in the terminal

4. If the connection doesn't happen automatically:
   - Shake your phone → "Settings" → "Debug server host & port"
   - Enter your PC's IP: `192.168.x.x:8081`
   - Go back and tap "Reload"

### Camera features

- **Take photos** with the capture button
- **Preview** after taking a photo
- **Save to gallery** (requires `expo-media-library`)
- **Flash support** (on/off/auto)

## 🔧 Important Notes

- **DO NOT use Expo Go** for this project (VisionCamera won't work)
- **Keep the development build installed** on your phone
- **Rebuild the APK** only when you modify native configurations or plugins
- **Hot reload works** for JavaScript/React code changes

## 🐛 Troubleshooting

### App won't connect to the server

1. Make sure PC and phone are on the **same Wi-Fi network**
2. Disable VPN and mobile data
3. Shake phone → "Reload"
4. Manually set IP: Settings → Debug server host & port

### Camera not showing

1. Ensure you're using the installed app (not Expo Go)
2. Grant camera permissions
3. Check that `react-native-vision-camera` is installed

### "ngrok tunnel took too long" error

- Use direct connection with IP instead of `--tunnel`
- Or try again later (ngrok may be temporarily unavailable)

### "Failed to download remote update" error

- Network issue between phone and PC
- Check Windows Firewall (allow Node.js)
- Use `--tunnel` as last resort

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.
- [VisionCamera documentation](https://react-native-vision-camera.com/docs/guides)

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.


## Principaux ajouts :

1. **Section "Camera Integration"** complète avec :
   - Configuration initiale (development build)
   - Instructions pour le développement quotidien
   - Fonctionnalités de la caméra

2. **Important Notes** pour rappeler d'utiliser l'app installée et pas Expo Go

3. **Troubleshooting** spécifique aux problèmes de caméra et de connexion

4. **Lien vers la documentation VisionCamera**

5. La commande de démarrage modifiée en `--clear` pour éviter les problèmes de cache