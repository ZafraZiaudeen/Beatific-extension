import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type FormValue =
    | string
    | string[]
    | boolean
    | number
    | Record<string, unknown>
    | Array<Record<string, unknown>>;

interface FormField {
    [fieldName: string]: FormValue;
}

interface FormErrors {
    [formName: string]: {
        [fieldName: string]: string | undefined;
    };
}

interface FormState {
    forms: {
        [formName: string]: FormField;
    };
    errors: FormErrors;
}

const initialState: FormState = {
    forms: {},
    errors: {},
};

export const formSlice = createSlice({
    name: 'form',
    initialState,
    reducers: {
        setFieldValue: (
            state,
            action: PayloadAction<{
                form: string;
                name: string;
                value: FormValue;
            }>
        ) => {
            const { form, name, value } = action.payload;
            if (!state.forms[form]) {
                state.forms[form] = {};
            }
            state.forms[form][name] = value;
        },
        setFieldError: (
            state,
            action: PayloadAction<{
                form: string;
                name: string;
                error: string | undefined;
            }>
        ) => {
            const { form, name, error } = action.payload;
            if (!state.errors[form]) {
                state.errors[form] = {};
            }
            if (error) {
                state.errors[form][name] = error;
            } else {
                delete state.errors[form][name];
                if (Object.keys(state.errors[form]).length === 0) {
                    delete state.errors[form];
                }
            }
        },
        resetForm: (state, action: PayloadAction<string>) => {
            const formName = action.payload;
            delete state.forms[formName];
            delete state.errors[formName];
        },
        resetAllForms: () => {
            return initialState;
        },
    },
});

export const { setFieldValue, setFieldError, resetForm, resetAllForms } = formSlice.actions;

export default formSlice.reducer;
