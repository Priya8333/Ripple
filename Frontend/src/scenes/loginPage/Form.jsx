
import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  useMediaQuery,
  Typography,
  useTheme,
} from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Formik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setLogin } from "state";
import Dropzone from "react-dropzone";
import FlexBetween from "components/FlexBetween";

const API_URL = "http://localhost:6001";

/* VALIDATION SCHEMAS */

const registerSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
  location: yup.string().required("Location is required"),
  occupation: yup.string().required("Occupation is required"),
  picture: yup.mixed().required("Please upload a picture"),
});

const loginSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

/* INITIAL VALUES */

const initialValuesRegister = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  location: "",
  occupation: "",
  picture: "",
};

const initialValuesLogin = {
  email: "",
  password: "",
};

const Form = () => {
  const [pageType, setPageType] = useState("login");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { palette } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isNonMobile = useMediaQuery("(min-width:600px)");

  const isLogin = pageType === "login";
  const isRegister = pageType === "register";

  /* REGISTER USER */

  const register = async (values, onSubmitProps) => {
    try {
      setErrorMessage("");
      setSuccessMessage("");

      const formData = new FormData();

      formData.append("firstName", values.firstName);
      formData.append("lastName", values.lastName);
      formData.append("email", values.email);
      formData.append("password", values.password);
      formData.append("location", values.location);
      formData.append("occupation", values.occupation);

      if (values.picture) {
        formData.append("picture", values.picture);
        formData.append("picturePath", values.picture.name);
      }

      const response = await fetch(
        `${API_URL}/auth/register`,
        {
          method: "POST",
          body: formData,
        }
      );

      const savedUser = await response.json();

      if (!response.ok) {
        setErrorMessage(
          savedUser.msg ||
          savedUser.error ||
          "Registration failed."
        );
        return;
      }

      setSuccessMessage("Registration successful! Please log in.");

      onSubmitProps.resetForm();
      setPageType("login");

    } catch (error) {
      console.error("Registration error:", error);

      setErrorMessage(
        "Unable to connect to the server. Please try again."
      );
    }
  };

  /* LOGIN USER */

  const login = async (values, onSubmitProps) => {
    try {
      setErrorMessage("");
      setSuccessMessage("");

      const response = await fetch(
        `${API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        }
      );

      const loggedIn = await response.json();

      if (!response.ok) {
        setErrorMessage(
          loggedIn.msg ||
          loggedIn.error ||
          "Login failed."
        );
        return;
      }

      if (!loggedIn.token || !loggedIn.user) {
        setErrorMessage("Invalid server response.");
        return;
      }

      dispatch(
        setLogin({
          user: loggedIn.user,
          token: loggedIn.token,
        })
      );

      onSubmitProps.resetForm();
      navigate("/home");

    } catch (error) {
      console.error("Login error:", error);

      setErrorMessage(
        "Unable to connect to the server. Please try again."
      );
    }
  };

  /* FORM SUBMISSION */

  const handleFormSubmit = async (values, onSubmitProps) => {
    setIsSubmitting(true);

    try {
      if (isLogin) {
        await login(values, onSubmitProps);
      }

      if (isRegister) {
        await register(values, onSubmitProps);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  /* UI */

  return (
    <Formik
      onSubmit={handleFormSubmit}
      initialValues={
        isLogin ? initialValuesLogin : initialValuesRegister
      }
      validationSchema={
        isLogin ? loginSchema : registerSchema
      }
    >
      {({
        values,
        errors,
        touched,
        handleBlur,
        handleChange,
        handleSubmit,
        setFieldValue,
        resetForm,
      }) => (
        <form onSubmit={handleSubmit}>

          <Box
            display="grid"
            gap="30px"
            gridTemplateColumns="repeat(4, minmax(0, 1fr))"
            sx={{
              "& > div": {
                gridColumn: isNonMobile ? undefined : "span 4",
              },
            }}
          >

            {/* REGISTER FIELDS */}

            {isRegister && (
              <>
                <TextField
                  label="First Name"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.firstName}
                  name="firstName"
                  error={
                    Boolean(touched.firstName) &&
                    Boolean(errors.firstName)
                  }
                  helperText={
                    touched.firstName && errors.firstName
                  }
                  sx={{ gridColumn: "span 2" }}
                />

                <TextField
                  label="Last Name"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.lastName}
                  name="lastName"
                  error={
                    Boolean(touched.lastName) &&
                    Boolean(errors.lastName)
                  }
                  helperText={
                    touched.lastName && errors.lastName
                  }
                  sx={{ gridColumn: "span 2" }}
                />

                <TextField
                  label="Location"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.location}
                  name="location"
                  error={
                    Boolean(touched.location) &&
                    Boolean(errors.location)
                  }
                  helperText={
                    touched.location && errors.location
                  }
                  sx={{ gridColumn: "span 4" }}
                />

                <TextField
                  label="Occupation"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  value={values.occupation}
                  name="occupation"
                  error={
                    Boolean(touched.occupation) &&
                    Boolean(errors.occupation)
                  }
                  helperText={
                    touched.occupation && errors.occupation
                  }
                  sx={{ gridColumn: "span 4" }}
                />

                {/* PROFILE PICTURE */}

                <Box
                  gridColumn="span 4"
                  border={`1px solid ${palette.neutral.medium}`}
                  borderRadius="5px"
                  p="1rem"
                >
                  <Dropzone
                    accept={{
                      "image/jpeg": [".jpg", ".jpeg"],
                      "image/png": [".png"],
                    }}
                    multiple={false}
                    onDrop={(acceptedFiles) => {
                      setFieldValue(
                        "picture",
                        acceptedFiles[0] || ""
                      );
                    }}
                  >
                    {({
                      getRootProps,
                      getInputProps,
                    }) => (
                      <Box
                        {...getRootProps()}
                        border={`2px dashed ${palette.primary.main}`}
                        p="1rem"
                        sx={{
                          "&:hover": {
                            cursor: "pointer",
                          },
                        }}
                      >
                        <input {...getInputProps()} />

                        {!values.picture ? (
                          <Typography>
                            Add Picture Here
                          </Typography>
                        ) : (
                          <FlexBetween>
                            <Typography>
                              {values.picture.name}
                            </Typography>
                            <EditOutlinedIcon />
                          </FlexBetween>
                        )}
                      </Box>
                    )}
                  </Dropzone>

                  {touched.picture && errors.picture && (
                    <Typography color="error" variant="caption">
                      {errors.picture}
                    </Typography>
                  )}
                </Box>
              </>
            )}

            {/* EMAIL */}

            <TextField
              label="Email"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.email}
              name="email"
              error={
                Boolean(touched.email) &&
                Boolean(errors.email)
              }
              helperText={
                touched.email && errors.email
              }
              sx={{ gridColumn: "span 4" }}
            />

            {/* PASSWORD */}

            <TextField
              label="Password"
              type="password"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.password}
              name="password"
              error={
                Boolean(touched.password) &&
                Boolean(errors.password)
              }
              helperText={
                touched.password && errors.password
              }
              sx={{ gridColumn: "span 4" }}
            />

          </Box>

          {/* ERROR MESSAGE */}

          {errorMessage && (
            <Typography
              color="error"
              sx={{ mt: 2 }}
            >
              {errorMessage}
            </Typography>
          )}

          {/* SUCCESS MESSAGE */}

          {successMessage && (
            <Typography
              color="success.main"
              sx={{ mt: 2 }}
            >
              {successMessage}
            </Typography>
          )}

          {/* BUTTONS */}

          <Box>
            <Button
              fullWidth
              type="submit"
              disabled={isSubmitting}
              sx={{
                m: "2rem 0",
                p: "1rem",
                backgroundColor: palette.primary.main,
                color: palette.background.alt,
                "&:hover": {
                  color: palette.primary.main,
                },
              }}
            >
              {isSubmitting
                ? "PLEASE WAIT..."
                : isLogin
                ? "LOGIN"
                : "REGISTER"}
            </Button>

            <Typography
              onClick={() => {
                if (isSubmitting) return;

                setPageType(
                  isLogin ? "register" : "login"
                );

                setErrorMessage("");
                setSuccessMessage("");
                resetForm();
              }}
              sx={{
                textDecoration: "underline",
                color: palette.primary.main,
                "&:hover": {
                  cursor: "pointer",
                  color: palette.primary.light,
                },
              }}
            >
              {isLogin
                ? "Don't have an account? Sign Up here."
                : "Already have an account? Login here."}
            </Typography>
          </Box>

        </form>
      )}
    </Formik>
  );
};

export default Form;
