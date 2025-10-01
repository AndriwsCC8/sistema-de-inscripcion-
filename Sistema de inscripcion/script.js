document.addEventListener('DOMContentLoaded', function () {
    const personalInfoForm = document.getElementById('personal-info-form');
    const subjectForm = document.getElementById('subject-form');
    const confirmationInfo = document.getElementById('confirmation-info');
    const subjectTableBody = document.querySelector('#subject-table tbody');

    const nameField = document.getElementById('name');
    const provinceField = document.getElementById('province');
    const cityField = document.getElementById('city');
    const sectorField = document.getElementById('sector');
    const streetField = document.getElementById('street');
    const careerField = document.getElementById('career');

    const registerBtn = document.getElementById('register-btn');
    const clearBtn = document.getElementById('clear-btn');
    const backToFormBtn = document.getElementById('back-to-form-btn');
    const acceptSubjectsBtn = document.getElementById('accept-subjects-btn');
    const backToSubjectsBtn = document.getElementById('back-to-subjects-btn');
    const finalizeBtn = document.getElementById('finalize-btn');

    // Validación del formulario de datos personales
    registerBtn.addEventListener('click', function () {
        if (!personalInfoForm.checkValidity()) {
            personalInfoForm.classList.add('was-validated');
        } else {
            switchToSection('subject-section');
        }
    });

    clearBtn.addEventListener('click', function () {
        personalInfoForm.reset();
        personalInfoForm.classList.remove('was-validated');
    });

    backToFormBtn.addEventListener('click', function () {
        switchToSection('form-section');
    });

    acceptSubjectsBtn.addEventListener('click', function () {
        confirmationInfo.innerHTML = `
            <p><strong>Nombre:</strong> ${nameField.value}</p>
            <p><strong>Provincia:</strong> ${provinceField.value}</p>
            <p><strong>Ciudad:</strong> ${cityField.value}</p>
            <p><strong>Sector:</strong> ${sectorField.value}</p>
            <p><strong>Calle:</strong> ${streetField.value}</p>
            <p><strong>Carrera:</strong> ${careerField.options[careerField.selectedIndex].text}</p>
        `;
        populateSubjects();
        switchToSection('confirmation-section');
    });

    backToSubjectsBtn.addEventListener('click', function () {
        switchToSection('subject-section');
    });

    finalizeBtn.addEventListener('click', function () {
        window.location.reload(); // Reinicia la página
    });

    function switchToSection(sectionId) {
        document.getElementById('form-section').classList.add('d-none');
        document.getElementById('subject-section').classList.add('d-none');
        document.getElementById('confirmation-section').classList.add('d-none');
        document.getElementById(sectionId).classList.remove('d-none');
    }

    function populateSubjects() {
        subjectTableBody.innerHTML = ''; 
        const subjects = subjectForm.querySelectorAll('input[type="checkbox"]:checked');
        subjects.forEach(subject => {
            const subjectName = subject.getAttribute('data-subject');
            const schedule = subject.parentElement.querySelector('input[type="radio"]:checked').value;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${subjectName}</td>
                <td>${schedule}</td>
            `;
            subjectTableBody.appendChild(row);
        });
    }
    
});








