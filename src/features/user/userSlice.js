import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAddress } from "../../services/apiGeocoding";

const FALLBACK_ERROR =
    "Could not get your current address. Please enter it manually.";

const NO_ADDRESS_ERROR =
    "No address was found for your location. Please enter it manually.";

const GEOLOCATION_ERROR_MESSAGES = {
    1: "Location permission was denied. You can enter your address manually.",
    2: "Your location is unavailable. Please try again or enter your address manually.",
    3: "Getting your location took too long. Please try again.",
};

function getCurrentPosition() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
        return Promise.reject(
            new Error("Geolocation is unavailable in this browser or context."),
        );
    }

    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: false,
            timeout: 10_000,
            maximumAge: 5 * 60_000,
        });
    });
}

function getFetchAddressErrorMessage(error) {
    const geolocationMessage = GEOLOCATION_ERROR_MESSAGES[error?.code];

    if (geolocationMessage) {
        return geolocationMessage;
    }

    if (error instanceof SyntaxError || error instanceof TypeError) {
        return FALLBACK_ERROR;
    }

    return error instanceof Error ? error.message : FALLBACK_ERROR;
}

export const fetchAddress = createAsyncThunk(
    "user/fetchAddress",
    async (_, { rejectWithValue }) => {
        try {
            const { latitude, longitude } = (await getCurrentPosition()).coords;

            const data = await getAddress({
                latitude,
                longitude,
            });

            const addressParts = [
                data?.locality?.trim() || data?.city?.trim(),
                data?.principalSubdivision?.trim(),
                data?.countryName?.trim(),
            ].filter(Boolean);

            const address = [...new Set(addressParts)].join(", ");

            if (!address) {
                return rejectWithValue(NO_ADDRESS_ERROR);
            }

            return address;
        } catch (error) {
            return rejectWithValue(getFetchAddressErrorMessage(error));
        }
    },
);

const userSlice = createSlice({
    name: "user",

    initialState: {
        username: "",
        address: "",
        addressStatus: "idle",
        addressError: "",
    },

    reducers: {
        setUsername: (state, action) => {
            state.username = action.payload;
        },

        setAddress: (state, action) => {
            state.address = action.payload;
            state.addressStatus = "idle";
            state.addressError = "";
        },
    },

    extraReducers: (builder) =>
        builder
            .addCase(fetchAddress.pending, (state) => {
                state.addressStatus = "loading";
                state.addressError = "";
            })

            .addCase(fetchAddress.fulfilled, (state, action) => {
                state.addressStatus = "succeeded";
                state.address = action.payload;
                state.addressError = "";
            })

            .addCase(fetchAddress.rejected, (state, action) => {
                state.addressStatus = "failed";
                state.addressError = action.payload ?? FALLBACK_ERROR;
            }),
});

export const { setUsername, setAddress } = userSlice.actions;

export default userSlice.reducer;
