import RegisterTitleSection from "@/features/auth/components/register/RegisterTitleSection.tsx";
import RegisterFormSection from "@/features/auth/components/register/RegisterFormSection.tsx";
import LoginByGoogleSection from "@/features/auth/components/login/LoginByGoogleSection.tsx";
import {Link} from "react-router-dom";
import {LOGIN} from "@/shared/constants/route.constant.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const RegisterPage = () => {
    const {t} = useAppTranslation();
    return (
        <>
            <RegisterTitleSection/>
            <RegisterFormSection/>
            <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-border-primary"/>
                <span className="text-sm text-text-muted">{t("common.or")}</span>
                <div className="flex-1 h-px bg-border-primary"/>
            </div>
            <LoginByGoogleSection/>
            <div className={"flex items-center gap-1 text-sm justify-center"}>
                <p>{t("auth.register.hasAccount")}</p>
                <Link to={LOGIN} className={"text-primary hover:text-primary-hover transition"}>{t("auth.login.action")}</Link>
            </div>
        </>
    );
};

export default RegisterPage;