import Button from "@/shared/components/button/Button.tsx";
import {useNavigate} from "react-router-dom";
import SuccessIcon from '@/assets/icons/verified-icon.svg'
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
const SuccessfulVerifiedAccountPage = () => {
    const {t} = useAppTranslation();
    const navigate = useNavigate();
    return (
        <div className={"flex flex-col items-center text-center gap-6"}>
            <div className={"flex justify-center items-center w-12 h-12 shrink-0"}>
                <img src={SuccessIcon} alt="success-icon" />
            </div>
            <header className={"flex flex-col gap-3 text-center"}>
                <div className={"flex items-center gap-1"}>

                    <h1 className={"text-text-primary font-semibold text-xl sm:text-2xl"}>{t("auth.verify.successTitle")}</h1>
                </div>
                <div className={"flex flex-col gap-1"}>
                    <h2 className={"text-text-secondary font-medium text-xs sm:text-sm"}>{t("auth.verify.activated")}</h2>
                    <span className={"text-text-secondary font-medium text-xs sm:text-sm"}>{t("auth.verify.redirecting")}</span>
                </div>
            </header>
            <div className={"w-full"}>
                <Button variant={"secondary"} fullWidth={true} onClick={() => navigate("/")}>{t("auth.verify.goToDashboard")}</Button>
            </div>
        </div>
    );
};

export default SuccessfulVerifiedAccountPage;