import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Button, FloatingLabel, Spinner } from "flowbite-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import ErrorMsg from "../../../../shared/components/Error-Message/ErrorMsg";
import { useMutation } from "@tanstack/react-query";
import { changePassword } from "../../services/auth.service";
import { HiInformationCircle } from "react-icons/hi";

const changePasswordSchema = z.object({
  password: z
    .string()
    .nonempty("Password is Required.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Must contain uppercase, lowercase, number and special character, with at least 8 characters.",
    ),
  newPassword: z
    .string()
    .nonempty("New Password is Required.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Must contain uppercase, lowercase, number and special character, with at least 8 characters.",
    ),
});

export default function ChangePassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [errMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: (data) => {
      setErrorMsg("");
      setSuccessMsg("");
      if (getValues("password") === getValues("newPassword")) {
        throw new Error("Passwords must not be matched");
      } else {
        return changePassword(data);
      }
    },
    onSuccess: () => {
      resetForm();
      setErrorMsg("");
      setSuccessMsg("Password Changed Successfully");
    },
    onError: (error) => {
      setSuccessMsg("");

      setErrorMsg(error.response?.data?.message || error.message);
    },
  });
  const {
    handleSubmit,
    register,
    reset,
    getValues,
    formState: { errors, touchedFields, isValid },
  } = useForm({
    defaultValues: {
      password: "",
      newPassword: "",
    },
    mode: "all",
    resolver: zodResolver(changePasswordSchema),
  });

  function togglePassword() {
    setShowPassword(!showPassword);
  }
  function toggleNewPassword() {
    setShowNewPassword(!showNewPassword);
  }

  function resetForm() {
    reset();
    setShowNewPassword(false);
    setShowPassword(false);
    setErrorMsg("");
    setSuccessMsg("");
  }

  return (
    <section className="flex justify-center items-start relative">
      <div className="w-75 sm:w-125 p-5 bg-white rounded-2xl relative">
        <h2 className="font-extrabold text-xl sm:text-2xl text-blue-500 mb-2">
          Change Your Password
        </h2>
        <p className="font-normal text-[14px] text-gray-400">
          Change your password easily.
        </p>

        <form
          onSubmit={handleSubmit(mutate)}
          className="py-3 h-fit overflow-y-auto scrollbar-none"
        >
          {/* password */}
          <div className="mb-6">
            <div className="relative z-0 w-full  group">
              <FloatingLabel
                variant="standard"
                label="Password"
                type={showPassword ? "text" : "password"}
                className="text-black!"
                {...register("password")}
              />

              <i
                onClick={togglePassword}
                className={`fa-solid absolute inset-e-0 top-1/2 text-gray-400 text-[14px] cursor-pointer ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
              ></i>
            </div>
            {errors.password && touchedFields.password ? (
              <ErrorMsg mess={errors.password.message} />
            ) : (
              <></>
            )}
          </div>

          {/* newPassword */}
          <div className="mb-6">
            <div className="relative z-0 w-full  group">
              <FloatingLabel
                variant="standard"
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                className="text-black!"
                {...register("newPassword")}
              />

              <i
                onClick={toggleNewPassword}
                className={`fa-solid absolute inset-e-0 top-1/2 text-gray-400 text-[14px] cursor-pointer ${showNewPassword ? "fa-eye-slash" : "fa-eye"}`}
              ></i>
            </div>
            {errors.newPassword && touchedFields.newPassword ? (
              <ErrorMsg mess={errors.newPassword.message} />
            ) : (
              <></>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center">
            <Button
              disabled={isPending || !isValid}
              type="submit"
              className="text-white bg-brand box-border disabled:cursor-not-allowed! disabled:bg-gray-600! border border-transparent hover:bg-brand-strong shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5"
            >
              {isPending ? (
                <>
                  <Spinner
                    size="sm"
                    aria-label="Info spinner example"
                    className="me-3"
                    light
                  />
                  Changing
                </>
              ) : (
                "Change Password"
              )}
            </Button>

            <Button
              type="button"
              onClick={resetForm}
              className="text-gray-700! bg-gray-200! box-border border border-transparent hover:bg-gray-700! hover:text-white! shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5"
            >
              Cancel
            </Button>
          </div>
        </form>
        {errMsg ? (
          <Alert color="failure" icon={HiInformationCircle}>
            <span className="font-medium">{errMsg}.</span>
          </Alert>
        ) : (
          <></>
        )}
        {successMsg ? (
          <Alert color="success" icon={HiInformationCircle}>
            <span className="font-medium">{successMsg}.</span>
          </Alert>
        ) : (
          <></>
        )}
      </div>
    </section>
  );
}
