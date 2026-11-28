import Input from "@/shared/components/inputs/Input.tsx";
import { Link, useNavigate } from "react-router-dom";
import { FORGOT_PASSWORD } from "@/shared/constants/route.constant.ts";
import Button from "@/shared/components/button/Button.tsx";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { useLogin } from "@/features/auth/hooks/useLogin.ts";
import type { LoginPayload } from "@/features/auth/types/auth.type.ts";
import { getAuthLoginErrorMessage } from "@/shared/utils/auth-error.ts";
import Toast from "@/shared/components/feedback/Toast";
import { useMessage } from "@/shared/hooks/useMessage";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const LoginFormSection = () => {
  const {t} = useAppTranslation();
  const [values, setValues] = useState<LoginPayload>({
    email: "",
    password: "",
  });
  const [message, setMessage] = useMessage();
  const { mutate, isPending } = useLogin();
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(values, {
      onSuccess: async () => {
        navigate("/");
      },
      onError: (error) => {
        setMessage({
          errorMessage: getAuthLoginErrorMessage(error.message),
          successMessage: ""
        });
      },
    });
  };
  return (
    <>
      <form
        method={"POST"}
        noValidate
        className={"flex flex-col gap-4 sm:gap-5"}
        onSubmit={handleSubmit}
      >
        <div className={"flex flex-col gap-1"}>
          <label htmlFor={"email"} className={"text-xs sm:text-sm font-medium"}>
            {t("auth.login.email")}<span className={"ml-2 text-error"}>*</span>
          </label>
          <Input
            className={"text-sm"}
            id={"email"}
            type={"email"}
            required
            autoComplete={"email"}
            name={"email"}
            aria-describedby={"email-error"}
            value={values.email}
            onChange={handleChange}
            placeholder={t("auth.login.emailPlaceholder")}
          />
          <span
            id={"email-error"}
            role={"alert"}
            className={"text-error"}
          ></span>
        </div>
        <div className={"flex flex-col gap-1"}>
          <label
            htmlFor={"password"}
            className={"text-xs sm:text-sm font-medium"}
          >
            {t("auth.login.password")}<span className={"ml-2 text-error"}>*</span>
          </label>
          <Input
            className={"text-sm"}
            id={"password"}
            type={"password"}
            required
            autoComplete={"current-password"}
            name={"password"}
            aria-describedby={"password-error"}
            value={values.password}
            onChange={handleChange}
            placeholder={t("auth.login.passwordPlaceholder")}
          />
          <span
            id={"password-error"}
            role={"alert"}
            className={"text-error"}
          ></span>
        </div>
        <div className={"flex justify-end"}>
          <Link
            to={FORGOT_PASSWORD}
            className={
              "text-primary hover:text-primary-hover text-sm transition"
            }
          >
            {t("auth.login.forgotPassword")}
          </Link>
        </div>
        <Button
          disabled={isPending}
          type={"submit"}
          className={"font-semibold"}
        >
          {isPending ? t("auth.login.loggingIn") : t("auth.login.action")}
        </Button>
      </form>

      {message.errorMessage && (
        <Toast
          variant={"error"}
          title={t("auth.login.failed")}
          message={message.errorMessage}
          onClose={() => setMessage({errorMessage: "", successMessage: ""})}
        />
      )}
    </>
  );
};

export default LoginFormSection;
