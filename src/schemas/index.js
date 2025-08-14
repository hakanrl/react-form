import * as yup from "yup";
const passwordRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/;

export const basicSchema = yup.object().shape({
  email: yup
    .string()
    .email("Geçerli bir email giriniz.")
    .required("Email girmek zorunludur."),
  age: yup
    .number()
    .positive("Lütfen pozitif bir sayı giriniz.")
    .integer("Lütfen bir tam sayı giriniz.")
    .required("Yaş girmek zorunludur."),
  password: yup
    .string()
    .min(5, "Lütfen minimum 5 karakter giriniz.")
    .matches(passwordRules, {
      message: "Lütfen en az 1 büyük harf 1 küçük harf ve 1 sayı giriniz.",
    })
    .required("Şifre girmek zorunludur."),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Şifreler eşleşmiyor")
    .required("Tekrar şifre girmek zorunludur."),
});

export const advancedSchema = yup.object().shape({
  username: yup
    .string()
    .min(3, "Kullanıcı adı minimum 3 karakterli olmalıdır")
    .required("Kullanıcı adı girmek zorunludur."),
  university: yup
    .string()
    .oneOf(["banü", "omü", "odtü", "itü"], "Lütfen üniversitenizi seçin")
    .required("Lütfen üniversite seçin"),
  isAccepted: yup.boolean().oneOf([true], "Kullanım koşullarını kabul ediniz"),
});
