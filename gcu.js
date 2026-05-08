
//  HEADER
let header = document.createElement("div");
header.style.background = "#8B0000";
header.style.color = "white";
header.style.padding = "10px";

header.innerHTML = `
<h1>GCU LAHORE</h1>
<p>GLOBAL EDUCATION OPPORTUNITIES</p>
`;
let main = document.getElementById("app");
main.append(header);


//  IMAGE SECTION
let img = document.createElement("img");
img.src = "https://gcu.edu.pk/uploads/images/2021-08-0383349.jpg";
img.style.width = "100%";

main.append(img);


//  NAVBAR
let nav = document.createElement("div");
nav.style.background = "#1E90FF";
nav.style.padding = "10px";
nav.style.display = "flex";
nav.style.justifyContent = "center";
nav.style.gap = "10%";

nav.innerHTML = `
<a href="#">Home page</a>
<a href="#">Search programs</a>
<a href="#">Our center</a>
<a href="#">Guide</a>
<a href="#">Advice center</a>
<a href="#">Scholarship</a>
<a href="#">Contacts</a>
`;

main.append(nav);


//  MAIN CONTENT
let container = document.createElement("div");
container.style.display = "flex";
container.style.padding = "20px";


// LEFT SIDE
let left = document.createElement("div");
left.style.width = "65%";

left.innerHTML = `
<h2>CONTACT INFORMATION</h2>
<p>Phasellus augue nec augue. Nam elit magna, hendrerit sit amet, tincidunt ac, viverra sed.</p>
<p>Tel: +12 345 678 90</p>
<p>Fax: +12 345 678 90</p>
<img
 src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmdOybveZNhU7aeb1QhxUA_geXakI2Tis9SA&s"
 width= "65%" valign = "top">

<h2>CONTACT FORM</h2>
 <input type="text" placeholder="Your Name"><br><br>
 <input type="text" placeholder="Your Fax"><br><br>
 <input type="text" placeholder="Your Phone"><br><br>
 <input type="email" placeholder="Your E-mail"><br><br>
 <textarea rows="8" cols="30" placeholder="Your Message"></textarea><br><br>
<button>Send</button>
<button>Clear</button>

`;


// RIGHT SIDE
let right = document.createElement("div");
right.style.width = "35%";
right.style.paddingLeft = "20px";

right.innerHTML = `
                <h2>OUR LOCATION</h2>
                <h3>ARGENTINA</h3>
                <p>Fusce euismod consequat ante. Lorem ipsum dolor sit amet , consectator adipiscing elit.</p>
                <h3>DENMARK</h3>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremoque.</p>
                <h3>FINLAND</h3>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremoque. </p>
                <a href="#">Read more</a>
`;

container.append(left);
container.append(right);

main.append(container);


//  FOOTER
let footer = document.createElement("div");
footer.style.background = "#72b0d4";
footer.style.padding = "10px";
footer.innerHTML = `<table width="100%" bgcolor="skyblue" cellpadding="10">
    <tr>
        <td align="center">study abroad @ 2007 | Privacy policy </td>
    </tr>
</table>`

main.append(footer);