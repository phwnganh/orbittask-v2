import Button from "@/shared/components/button/Button.tsx";
import EmailIcon from '@/assets/icons/email-icon.svg'
import {Link, useLocation} from "react-router-dom";
import {LOGIN} from "@/shared/constants/route.constant.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
const VerifiedAccountPage = () => {
    const {t} = useAppTranslation();
    const location = useLocation();
    const email = location.state?.email || "";
    const getEmagetEtEmailProviderUrl = (email: string) => {
        const domain = email.split("@")[1]
        switch (domain){
            case "gmail.com":
                return "https://mail.google.com";
            case "hotmail.com":
                return "https://outlook.live.com";
            case "yahoo.com":
                return "https://mail.yahoo.com";
            default:
                return null;
        }
    }

    const handleOpenEmail = () => {
        const url = getEmagetEtEmailProviderUrl(email)
        if(url){
            window.open(url, "_blank");
        }
    }
    return (
        <div className={"flex flex-col items-center text-center gap-6"}>
            <div className={"w-12 h-12 flex items-center justify-center shrink-0"}>
                <img src={EmailIcon} alt="email-icon" className={"text-text-primary text-center"}/>
            </div>
            <header className={"flex flex-col gap-2 text-center"}>
                <h1 className={"text-text-primary font-semibold text-xl sm:text-2xl"}>{t("auth.verify.checkEmail")}</h1>
                <h2 className={"text-text-secondary font-medium text-xs sm:text-sm"}>{t("auth.verify.sentLink")} <span className={"text-primary"}>{email}</span></h2>
            </header>
            <div className={"flex flex-col gap-3 w-full"}>
                <Button type={"button"} onClick={handleOpenEmail}>{t("auth.verify.openEmail")}</Button>
                <Button type={"button"} variant={"secondary"}>{t("auth.verify.resendEmail")}</Button>
            </div>

            <Link to={LOGIN} className={"text-sm text-text-muted hover:text-primary transition"}>{t("auth.verify.backToLogin")}</Link>
        </div>
    );
};

export default VerifiedAccountPage;