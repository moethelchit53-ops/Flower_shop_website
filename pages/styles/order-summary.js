function selectReceiverOption(option) {
    const someoneElseButton =
        document.getElementById("someoneElseButton");

    const selfButton =
        document.getElementById("selfButton");

    if (option === "someone") {
        someoneElseButton.classList.add("selected");
        selfButton.classList.remove("selected");
    } else {
        selfButton.classList.add("selected");
        someoneElseButton.classList.remove("selected");
    }
}

const locationData = {
    central: {
        Bangkok: {
            "Phra Nakhon": [
                "Khlong Mahanak",
                "Bang Khun Phrom"
            ],
            "Bang Kapi": [
                "Phlabphla",
                "Hua Mak"
            ]
        }
    },

    north: {
        "Chiang Mai": {
            "Mueang Chiang Mai": [
                "Chang Phueak",
                "Si Phum"
            ],
            "Hang Dong": [
                "Nong Khwai",
                "San Phak Wan"
            ]
        }
    },

    northeast: {
        "Khon Kaen": {
            "Mueang Khon Kaen": [
                "Ban Pet",
                "Nai Mueang"
            ],
            "Chum Phae": [
                "Phon Thong",
                "Non Han"
            ]
        }
    },

    south: {
        Phuket: {
            "Mueang Phuket": [
                "Talat Yai",
                "Talat Nuea"
            ],
            Thalang: [
                "Thep Krasattri",
                "Si Sunthon"
            ]
        }
    }
};

function updateLocationOptions() {
    const region = document.getElementById("region").value;
    const province = document.getElementById("province");

    province.innerHTML =
        '<option value="">Select Province</option>';

    document.getElementById("district").innerHTML =
        '<option value="">Select District</option>';

    document.getElementById("subdistrict").innerHTML =
        '<option value="">Select Subdistrict</option>';

    if (region && locationData[region]) {
        Object.keys(locationData[region]).forEach(item => {
            province.innerHTML +=
                `<option value="${item}">${item}</option>`;
        });
    }
}

function updateDistrictOptions() {
    const region = document.getElementById("region").value;
    const province = document.getElementById("province").value;

    const district =
        document.getElementById("district");

    district.innerHTML =
        '<option value="">Select District</option>';

    document.getElementById("subdistrict").innerHTML =
        '<option value="">Select Subdistrict</option>';

    if (region && province) {
        Object.keys(locationData[region][province])
            .forEach(item => {
                district.innerHTML +=
                    `<option value="${item}">${item}</option>`;
            });
    }
}

function updateSubdistrictOptions() {
    const region = document.getElementById("region").value;
    const province = document.getElementById("province").value;
    const district = document.getElementById("district").value;

    const subdistrict =
        document.getElementById("subdistrict");

    subdistrict.innerHTML =
        '<option value="">Select Subdistrict</option>';

    if (region && province && district) {
        locationData[region][province][district]
            .forEach(item => {
                subdistrict.innerHTML +=
                    `<option value="${item}">${item}</option>`;
            });
    }
}