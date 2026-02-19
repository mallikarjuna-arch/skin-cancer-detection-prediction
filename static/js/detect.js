let uploadButton = document.getElementById("upload");
let chosenImage = document.getElementById("chosen-image");
var resultContainer = document.getElementById('result-container');

resultContainer.style.display = "none";

uploadButton.onchange = () => {
  let reader = new FileReader();
  reader.readAsDataURL(uploadButton.files[0]);
  reader.onload = () => {
    chosenImage.setAttribute("src", reader.result);
  };
};

hideLoadingSpinner();

function showLoadingSpinner() {
  var spinner = document.getElementById('loading-spinner');
  spinner.style.display = 'flex';
}

function hideLoadingSpinner() {
  var spinner = document.getElementById('loading-spinner');
  spinner.style.display = 'none';
}

/* ✅ CREATE MAP BUTTON ONLY ONCE */
var mapButton = document.createElement("button");
mapButton.className = "mapButton";
mapButton.innerHTML = "Look for Clinics";

mapButton.addEventListener("click", function () {
  window.open(
    'https://www.google.com/maps/search/skin+cancer+hospital+near+me/@13.9558062,75.5549881,13z/data=!3m1!4b1'
  );
});

function displayResponse(response) {
  resultContainer.style.cssText = `
    display: flex;
    flex-direction: column;
    background-color: transparent;
  `;
  resultContainer.style.marginTop = "22px";

  // Clear previous result
  resultContainer.innerHTML = '';

  var diseaseElement = document.createElement('p');
  diseaseElement.textContent = 'Disease: ' + response.disease;
  diseaseElement.style.color = 'white';
  diseaseElement.style.marginTop = '7px';

  var accuracyElement = document.createElement('p');
  accuracyElement.textContent = 'Accuracy: ' + response.accuracy + " %";
  accuracyElement.style.color = 'white';
  accuracyElement.style.marginTop = '7px';

  var medicineElement = document.createElement('p');
  medicineElement.textContent = 'Medicine: ' + response.medicine;
  medicineElement.style.color = 'white';
  medicineElement.style.marginTop = '7px';

  resultContainer.appendChild(diseaseElement);
  resultContainer.appendChild(accuracyElement);
  resultContainer.appendChild(medicineElement);

  /* ✅ APPEND BUTTON ONLY IF NOT ALREADY PRESENT */
  if (!document.querySelector('.mapButton')) {
    resultContainer.appendChild(mapButton);
  }
}

function displayError(message) {
  var errorContainer = document.getElementById('error-container');
  errorContainer.innerHTML = '';

  var errorMessageElement = document.createElement('h4');
  errorContainer.style.marginTop = '55px';
  errorMessageElement.style.color = 'red';
  errorMessageElement.style.backgroundColor = 'transparent';
  errorMessageElement.textContent = message;

  errorContainer.appendChild(errorMessageElement);
}

function submitForm() {
  var form = document.getElementById('uploadForm');
  var formData = new FormData(form);

  var xhr = new XMLHttpRequest();
  xhr.open('POST', '/detect', true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      alert(xhr.responseText);
    } else {
      alert('Error occurred while uploading the file.');
    }
  };
  xhr.send(formData);
}

function detectFunction() {
  showLoadingSpinner();

  var fileInput = document.getElementById('upload');

  var formData = new FormData();
  formData.append('file', fileInput.files[0]);

  var xhr = new XMLHttpRequest();
  xhr.open('POST', '/detect', true);
  xhr.onload = function () {
    hideLoadingSpinner();

    if (xhr.status === 200) {
      var response = JSON.parse(xhr.responseText);
      displayResponse(response);
    } else {
      var response = JSON.parse(xhr.responseText);
      displayError('Error: ' + response.message);

      setTimeout(() => {
        displayError('');
      }, 1000);
    }
  };
  xhr.send(formData);
}
