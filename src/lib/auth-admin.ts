import { FirebaseError } from "firebase/app";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { auth } from "./firebase";

export function authErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return error instanceof Error ? error.message : "Une erreur est survenue.";
  }

  switch (error.code) {
    case "auth/wrong-password":
    case "auth/invalid-credential":
    case "auth/user-not-found":
      return "Cet email ou mot de passe n'est pas reconnu dans ce projet Firebase.";
    case "auth/operation-not-allowed":
      return "La connexion par email et mot de passe n'est pas activée dans Firebase Authentication.";
    case "auth/unauthorized-domain":
      return "Le domaine actuel n'est pas autorisé dans les paramètres Firebase Authentication.";
    case "auth/invalid-email":
      return "L'adresse email n'est pas valide.";
    case "auth/too-many-requests":
      return "Trop de tentatives. Attendez un moment puis réessayez.";
    case "auth/network-request-failed":
      return "Connexion réseau impossible. Vérifiez votre connexion et réessayez.";
    case "auth/api-key-not-valid.-please-pass-a-valid-api-key.":
      return "La clé Firebase configurée pour ce site est invalide.";
    case "auth/weak-password":
      return "Le nouveau mot de passe doit contenir au moins 6 caractères.";
    case "auth/requires-recent-login":
      return "Reconnectez-vous puis réessayez.";
    default:
      return `Échec de connexion Firebase (${error.code}).`;
  }
}

export async function changePassword(currentPassword: string, newPassword: string) {
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user?.email) throw new Error("Vous devez être connecté.");

  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  await updatePassword(user, newPassword);
}
