import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { createClient } from "../../redux/action/user";
import { useForm, Controller } from "react-hook-form";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const CreateClient = ({ open, setOpen, scroll }) => {
  //////////////////////////////////////// VARIABLES /////////////////////////////////////
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  //////////////////////////////////////// REACT HOOK FORM /////////////////////////////////////
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      password: "",
      phone: "",
      email: "",
    },
    mode: "onBlur",
  });

  //////////////////////////////////////// FUNCTIONS /////////////////////////////////////
  const onSubmit = (data) => {
    dispatch(createClient(data, setOpen, reset));
  };

  const handleClose = () => {
    setOpen(false);
    reset();
  };

  return (
    <div>
      <Dialog
        scroll={scroll}
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        fullWidth="sm"
        maxWidth="sm"
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">Add New Client</div>
          <div className="cursor-pointer" onClick={handleClose}>
            <PiXLight className="text-[25px]" />
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
            <div className="text-xl flex justify-start items-center gap-2 font-normal">
              <PiNotepad size={23} />
              <span>Client Details</span>
            </div>
            <Divider />
            <form onSubmit={handleSubmit(onSubmit)}>
              <table className="mt-4">
                <tbody>
                  <tr>
                    <td className="pb-4 text-lg">First Name </td>
                    <td className="pb-4">
                      <Controller
                        name="firstName"
                        control={control}
                        rules={{ 
                          required: "First name is required",
                          minLength: {
                            value: 2,
                            message: "First name must be at least 2 characters"
                          }
                        }}
                        render={({ field }) => (
                          <div>
                            <TextField
                              {...field}
                              size="small"
                              fullWidth
                              error={!!errors.firstName}
                              helperText={errors.firstName?.message}
                            />
                          </div>
                        )}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-4 text-lg">Last Name </td>
                    <td className="pb-4">
                      <Controller
                        name="lastName"
                        control={control}
                        rules={{ 
                          required: "Last name is required",
                          minLength: {
                            value: 2,
                            message: "Last name must be at least 2 characters"
                          }
                        }}
                        render={({ field }) => (
                          <div>
                            <TextField
                              {...field}
                              size="small"
                              fullWidth
                              error={!!errors.lastName}
                              helperText={errors.lastName?.message}
                            />
                          </div>
                        )}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-4 text-lg">User Name </td>
                    <td className="pb-4">
                      <Controller
                        name="username"
                        control={control}
                        rules={{ 
                          required: "Username is required",
                          minLength: {
                            value: 3,
                            message: "Username must be at least 3 characters"
                          },
                          pattern: {
                            value: /^[a-zA-Z0-9_]+$/,
                            message: "Username can only contain letters, numbers, and underscores"
                          }
                        }}
                        render={({ field }) => (
                          <div>
                            <TextField
                              {...field}
                              size="small"
                              fullWidth
                              error={!!errors.username}
                              helperText={errors.username?.message}
                            />
                          </div>
                        )}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-4 text-lg">Email </td>
                    <td className="pb-4">
                      <Controller
                        name="email"
                        control={control}
                        rules={{
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address"
                          }
                        }}
                        render={({ field }) => (
                          <div>
                            <TextField
                              {...field}
                              size="small"
                              fullWidth
                              placeholder="Optional"
                              error={!!errors.email}
                              helperText={errors.email?.message}
                            />
                          </div>
                        )}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="flex items-start pt-2 text-lg">Password </td>
                    <td className="pb-4">
                      <Controller
                        name="password"
                        control={control}
                        rules={{ 
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters"
                          }
                        }}
                        render={({ field }) => (
                          <div>
                            <TextField
                              {...field}
                              type="password"
                              size="small"
                              fullWidth
                              error={!!errors.password}
                              helperText={errors.password?.message}
                            />
                          </div>
                        )}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="flex items-start pt-2 text-lg">Phone </td>
                    <td className="pb-4">
                      <Controller
                        name="phone"
                        control={control}
                        rules={{ 
                          required: "Phone number is required",
                          pattern: {
                            value: /^[0-9+\-\s()]+$/,
                            message: "Invalid phone number format"
                          },
                          minLength: {
                            value: 10,
                            message: "Phone number must be at least 10 digits"
                          }
                        }}
                        render={({ field }) => (
                          <div>
                            <TextField
                              {...field}
                              type="tel"
                              size="small"
                              fullWidth
                              error={!!errors.phone}
                              helperText={errors.phone?.message}
                            />
                          </div>
                        )}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </form>
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={handleClose}
            variant="contained"
            type="reset"
            className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit(onSubmit)}
            variant="contained"
            type="submit"
            className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin"
            disabled={isFetching}
          >
            {isFetching ? 'Creating...' : 'Create'}
          </button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CreateClient;
