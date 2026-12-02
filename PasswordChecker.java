import java.util.Scanner;
import java.util.Set;

/**
 * PasswordChecker - évalue la robustesse d'un mot de passe.
 * Critères : longueur, types de caractères, mots de passe courants, répétitions.
 *
 * Compilation : javac PasswordChecker.java
 * Exécution   : java PasswordChecker
 *
 * Auteur : Bonnat Tan - Guardia Cybersecurity School
 */
public class PasswordChecker {

    private static final Set<String> COMMON = Set.of(
        "123456", "password", "azerty", "qwerty", "admin",
        "motdepasse", "111111", "123456789", "soleil", "bonjour"
    );

    public static int score(String pwd) {
        if (COMMON.contains(pwd.toLowerCase())) {
            return 0; // mot de passe connu : à bannir
        }
        int points = 0;
        if (pwd.length() >= 8)  points++;
        if (pwd.length() >= 12) points++;
        if (pwd.matches(".*[a-z].*")) points++;
        if (pwd.matches(".*[A-Z].*")) points++;
        if (pwd.matches(".*[0-9].*")) points++;
        if (pwd.matches(".*[^a-zA-Z0-9].*")) points++;
        if (pwd.matches(".*(.)\\1\\1.*")) points--; // 3 caractères identiques à la suite
        return Math.max(points, 0);
    }

    public static String verdict(int points) {
        if (points <= 2) return "FAIBLE";
        if (points <= 4) return "MOYEN";
        return "FORT";
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Mot de passe à tester : ");
        String pwd = in.nextLine();
        int s = score(pwd);
        System.out.println("Score   : " + s + "/6");
        System.out.println("Verdict : " + verdict(s));
        if (s <= 4) {
            System.out.println("Conseil : 12 caractères minimum, avec majuscules, chiffres et symboles.");
        }
        in.close();
    }
}
