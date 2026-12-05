import LoginTitleSection from "@/features/auth/components/login/LoginTitleSection.tsx";
import LoginFormSection from "@/features/auth/components/login/LoginFormSection.tsx";
import LoginByGoogleSection from "@/features/auth/components/login/LoginByGoogleSection.tsx";
import { Link } from "react-router-dom";
import { REGISTER } from "@/shared/constants/route.constant.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const LoginPage = () => {
  const { t } = useAppTranslation();
  return (
    <>
      <LoginTitleSection />
      <LoginFormSection />
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-border-primary" />
        <span className="text-sm text-text-muted">{t("common.or")}</span>
        <div className="flex-1 h-px bg-border-primary" />
      </div>
      <LoginByGoogleSection />
      <div className={"flex items-center gap-1 text-sm justify-center"}>
        <p>{t("auth.login.noAccount")}</p>
        <Link
          to={REGISTER}
          className={"text-primary hover:text-primary-hover transition"}
        >
          {t("auth.register.action")}
        </Link>
      </div>
    </>
  );
};

export default LoginPage;
