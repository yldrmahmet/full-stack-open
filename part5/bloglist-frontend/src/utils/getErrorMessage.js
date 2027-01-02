const getErrorMessage = (error) => {
  let errorMsg = "please check your internet connection";
  if (error.response && error.response.data.error)
    errorMsg = error.response.data.error;
  else if (error.response) errorMsg = "server error, please try again later";
  return errorMsg;
};

export default getErrorMessage;
