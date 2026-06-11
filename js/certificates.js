const certificates = [
{
    title: "IEEE NKCon 2025 Research Presentation",
    issuer: "IEEE Bangalore Section",
    date: "September 2025",
    credential: "NKCon 2025",
    image: "assets/certificates/ieee.png",
    description:
    "Presented the research paper 'Hybrid Ransomware Detection and Prevention System Using Machine Learning and Behavioral Analysis' at IEEE NKCon 2025."
},
{
    title: "Introduction to Selenium",
    issuer: "Simplilearn SkillUp",
    date: "21 September 2025",
    credential: "9024053",
    image: "assets/certificates/selenium.png",
    description:
    "Completed Introduction to Selenium and learned automation testing fundamentals."
},
{
    title: "Introduction to DevOps Tools",
    issuer: "SkillUp",
    date: "15 February 2026",
    credential: "9848261",
    image: "assets/certificates/devops.png",
    description:
    "Learned DevOps fundamentals, CI/CD concepts, automation practices, and deployment workflows."
},
{
    title: "Foundation of Cloud IoT Edge ML",
    issuer: "NPTEL",
    date: "2025",
    credential: "NPTEL Elite",
    image: "assets/certificates/nptel.png",
    description:
    "Successfully completed Foundation of Cloud IoT Edge ML and earned Elite Certification."
}
];

const certificateContainer =
document.getElementById("certificates-container");

function loadCertificates() {

    if(!certificateContainer) return;

    certificateContainer.innerHTML = "";

    certificates.forEach((certificate,index)=>{

        const card = document.createElement("div");

        card.classList.add("certificate-card");

        card.innerHTML = `
        
        <img
            src="${certificate.image}"
            alt="${certificate.title}">

        <div class="certificate-content">

            <h3>
                ${certificate.title}
            </h3>

            <p>
                <strong>Issuer:</strong>
                ${certificate.issuer}
            </p>

            <p>
                <strong>Date:</strong>
                ${certificate.date}
            </p>

            <p>
                <strong>Credential:</strong>
                ${certificate.credential}
            </p>

            <button
                class="view-certificate-btn"
                onclick="openCertificate(${index})">

                View Details

            </button>

        </div>
        
        `;

        certificateContainer.appendChild(card);

    });

}

function openCertificate(index){

    const certificate = certificates[index];

    const modal = document.getElementById("certificateModal");

    document.getElementById("modalTitle").innerText =
    certificate.title;

    document.getElementById("modalIssuer").innerText =
    certificate.issuer;

    document.getElementById("modalDate").innerText =
    certificate.date;

    document.getElementById("modalCredential").innerText =
    certificate.credential;

    document.getElementById("modalDescription").innerText =
    certificate.description;

    document.getElementById("modalImage").src =
    certificate.image;

    modal.classList.add("show");

}

function closeCertificate(){

    document
    .getElementById("certificateModal")
    .classList
    .remove("show");

}

document.addEventListener("DOMContentLoaded",()=>{

    loadCertificates();

});