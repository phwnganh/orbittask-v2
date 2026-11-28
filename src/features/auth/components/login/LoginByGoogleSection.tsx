import Button from "@/shared/components/button/Button.tsx";
import GoogleIcon from '@/assets/icons/google-icon.svg'
import {useLoginWithGoogle} from "@/features/auth/hooks/useLogin.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
const LoginByGoogleSection = () => {
    const {t} = useAppTranslation();
    const {mutate} = useLoginWithGoogle()

    const handleLoginByGoogle = async () => {
        mutate()
    }
    return (
        <Button onClick={handleLoginByGoogle} type={"button"} variant={"secondary"} className={"flex items-center gap-2 justify-center"}>
            <div className={"flex justify-center items-center w-4 h-4 shrink-0"}>
                <img src={GoogleIcon} alt={"google-icon"}/>
            </div>
            <span className={"text-text-primary font-medium"}>{t("auth.continueWithGoogle")}</span>
        </Button>
    );
};

export default LoginByGoogleSection;