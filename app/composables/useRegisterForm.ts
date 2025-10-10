export const useRegisterForm = () => {
	const form = useState("form.register", () => ({
		avatar: "",
		fullname: "",
		email: "",
		username: "",
		password: "",
		passwordConfirmation: "",
		phoneCode: "+62",
		phoneNumber: "",
		gender: "",
		birthdate: "",
		province: "",
		city: "",
	}));

	return {
		form,
	};
};
