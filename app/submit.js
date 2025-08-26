import { form } from "./app";
import { login } from "./app";
import { pass } from "./app";
import { email } from "./app";

form.addEventListener("submit", (e) => {
  pass.value = ("")
  alert("field to full");
  email.value = ("")
    alert("field to full");


  const userdata = {
    email: e.target.email.value,
    password: e.target.password.value,
  };
  login(userdata);

  e.preventDefault();
});
