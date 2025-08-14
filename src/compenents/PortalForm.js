import React from "react";
import { Form, Formik } from "formik";
import CustomInput from "./CustomInput";
import { advancedSchema } from "../schemas";
import CustomSelect from "./CustomSelect";
import CustomCheckbox from "./CustomCheckbox";
import { Link } from "react-router-dom";

const onSubmit = async (values, actions) => {
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });
  actions.resetForm();
};

export const PortalForm = () => {
  return (
    <>
      <Formik
        initialValues={{ username: "", university: "", isAccepted: false }}
        onSubmit={onSubmit}
        validationSchema={advancedSchema}
      >
        {({ isSubmitting }) => (
          <Form>
            <CustomInput
              label=" Kullanıcı Adı"
              name="username"
              type="text"
              placeholder="Kullanıcı adını giriniz."
            />
            <CustomSelect
              label="Okulunuz"
              name="university"
              placeholder="Üniversitenizi seçiniz."
            >
              <option value="">Lütfen Üniversite Seçiniz</option>
              <option value="banü">BANÜ</option>
              <option value="omü">OMÜ</option>
              <option value="odtü">ODTÜ</option>
              <option value="itü">İTÜ</option>
            </CustomSelect>
            <CustomCheckbox type="checkbox" name="isAccepted" />
            <button disabled={isSubmitting} type="submit">
              Kaydet
            </button>
            <Link className="form-link" to="/">
              Ana forma git
            </Link>
          </Form>
        )}
      </Formik>
    </>
  );
};
