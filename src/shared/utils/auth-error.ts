import {AUTH_LOGIN_ERROR_MAP} from "@/shared/constants/auth-error.constant.ts";
import i18n from "@/shared/libs/i18n/i18n";

export const getAuthLoginErrorMessage = (error?: string) => {
    if(!error) return i18n.t("auth.login.somethingWentWrong");
    const translationKey = AUTH_LOGIN_ERROR_MAP[error];
    return translationKey ? i18n.t(translationKey) : i18n.t("auth.login.loginFailed");
}