/* =====================================
   EMAILJS CONFIGURATION
===================================== */

// Replace these with your EmailJS credentials

const EMAILJS_PUBLIC_KEY =
"YOUR_PUBLIC_KEY";

const EMAILJS_SERVICE_ID =
"YOUR_SERVICE_ID";

const EMAILJS_TEMPLATE_ID =
"YOUR_TEMPLATE_ID";

/* =====================================
   INITIALIZE EMAILJS
===================================== */

(function(){

    emailjs.init({
        publicKey:
        EMAILJS_PUBLIC_KEY
    });

})();

/* =====================================
   CONTACT FORM
===================================== */

const contactForm =
document.getElementById(
    "contactForm"
);

if(contactForm){

    contactForm.addEventListener(
        "submit",
        function(e){

            e.preventDefault();

            const submitBtn =
            contactForm.querySelector(
                "button"
            );

            submitBtn.disabled =
            true;

            submitBtn.innerText =
            "Sending...";

            const templateParams = {

                from_name:
                document
                .getElementById("name")
                .value,

                from_email:
                document
                .getElementById("email")
                .value,

                subject:
                document
                .getElementById("subject")
                .value,

                message:
                document
                .getElementById("message")
                .value,

                to_name:
                "Harsha Manjunath Naik",

                reply_to:
                document
                .getElementById("email")
                .value

            };

            emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams
            )

            .then(function(){

                showNotification(
                    "Message sent successfully!",
                    "success"
                );

                contactForm.reset();

                submitBtn.disabled =
                false;

                submitBtn.innerText =
                "Send Message";

            })

            .catch(function(error){

                console.error(
                    error
                );

                showNotification(
                    "Failed to send message. Please try again.",
                    "error"
                );

                submitBtn.disabled =
                false;

                submitBtn.innerText =
                "Send Message";

            });

        }
    );

}

/* =====================================
   NOTIFICATION SYSTEM
===================================== */

function showNotification(
    message,
    type
){

    const notification =
    document.createElement(
        "div"
    );

    notification.className =
    `notification ${type}`;

    notification.innerText =
    message;

    document.body.appendChild(
        notification
    );

    setTimeout(()=>{

        notification.classList.add(
            "show"
        );

    },100);

    setTimeout(()=>{

        notification.classList.remove(
            "show"
        );

        setTimeout(()=>{

            notification.remove();

        },500);

    },4000);

}

/* =====================================
   EMAIL VALIDATION
===================================== */

function isValidEmail(
    email
){

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

const emailField =
document.getElementById(
    "email"
);

if(emailField){

    emailField.addEventListener(
        "blur",
        ()=>{

            if(
                emailField.value &&
                !isValidEmail(
                    emailField.value
                )
            ){

                emailField.style.border =
                "1px solid red";

            }
            else{

                emailField.style.border =
                "";

            }

        }
    );

}

/* =====================================
   CHARACTER COUNTER
===================================== */

const messageField =
document.getElementById(
    "message"
);

if(messageField){

    const counter =
    document.createElement(
        "small"
    );

    counter.id =
    "messageCounter";

    counter.innerText =
    "0 / 1000";

    messageField.parentNode.appendChild(
        counter
    );

    messageField.addEventListener(
        "input",
        ()=>{

            counter.innerText =
            `${messageField.value.length} / 1000`;

        }
    );

}

/* =====================================
   AUTO FILL SUBJECT
===================================== */

const subjectField =
document.getElementById(
    "subject"
);

if(subjectField){

    subjectField.addEventListener(
        "focus",
        ()=>{

            if(
                subjectField.value === ""
            ){

                subjectField.placeholder =
                "Job Opportunity / Collaboration / Project Discussion";

            }

        }
    );

}