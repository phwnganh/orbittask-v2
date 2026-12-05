import Logo from '@/assets/images/sidebar_logo.png'
import { useAppTranslation } from '@/shared/hooks/useAppTranslation';
const LoginTitleSection = () => {
    const {t} = useAppTranslation();
    return (
        <header className={"flex flex-col gap-2 text-center"}>
            <div className={"flex justify-center items-center shrink-0"}>
                <img src={Logo} alt={"logo"} className="object-contain"/>
            </div>
            <div className={"flex flex-col gap-1"}>
                <h1 className={"text-text-primary font-semibold text-xl sm:text-2xl"}>{t("auth.login.title")}</h1>
                <h2 className={"text-text-secondary font-medium text-sm"}>{t("auth.login.subtitle")}</h2>
            </div>
        </header>
    );
};

export default LoginTitleSection;