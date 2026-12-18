# EXPO-00 — отчёт

## Что сделано

1. Зарегистрирован аккаунт на expo.dev.
2. Установлено приложение Expo Go на телефон.
3. Создан проект Expo:
   npx create-expo-app@latest my-expo-app --template blank-typescript
4. Запущен сервер: npx expo start.

## Проблема

При открытии проекта в Expo Go на iOS возникла ошибка:

> You need to be signed in to Expo Go and Expo CLI to open your project.
> Run "npx expo login" on your computer to sign in with Expo CLI.

Вход через npx expo login выполнен, аккаунт совпадает, но на физическом iOS-устройстве
проект не открылся. Требуется дополнительная настройка входа на устройстве.

## Вывод

Окружение Expo подготовлено, но запуск на физическом iOS-устройстве не удалось завершить.
