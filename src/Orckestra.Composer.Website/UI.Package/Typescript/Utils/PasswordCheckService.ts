export const enum PasswordCheckStrength {
    Short = 'short',
    Common = 'common',
    Weak = 'weak',
    Ok = 'ok',
    Strong = 'strong',
}

export class PasswordCheckService {
    private readonly minimumLength: number;
    private readonly passwordPattern: RegExp;

    constructor({minimumLength = 6, passwordPattern}) {
        this.minimumLength = minimumLength;
        this.passwordPattern = passwordPattern;
    }

    public isPasswordCommon(password: string): boolean {
        return this.passwordPattern.test(password);
    }

    //
    // Returns the strength of the current password
    //
    public checkPasswordStrength(password: string): PasswordCheckStrength {
        const rules = [
            /.*[a-z].*/,      // Lowercase letters
            /.*[A-Z].*/,      // Uppercase letters
            /.*[0-9].*/,      // Numbers
            /[^a-zA-Z0-9]/    // Special characters (inc. space)
        ];
        const numberOfElements = rules.filter(rule => rule.test(password)).length;

        // Check then strength of this password using some simple rules
        if (password === null || password.length < this.minimumLength) {
            return PasswordCheckStrength.Short;
        }
        if (!this.isPasswordCommon(password)) {
            return PasswordCheckStrength.Common;
        }
        if (numberOfElements <= 2) {
            return PasswordCheckStrength.Weak;
        }
        if (numberOfElements === 3) {
            return PasswordCheckStrength.Ok;
        }

        return PasswordCheckStrength.Strong;
    }
}
