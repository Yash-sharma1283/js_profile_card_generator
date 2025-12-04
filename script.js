const profiles = [
  {
    name: "Aarav Sharma",
    profession: "Software Developer",
    profilePic: "https://randomuser.me/api/portraits/men/45.jpg",
    description: "Passionate full-stack developer specializing in JavaScript, React, and backend APIs."
  },
  {
    name: "Riya Mehta",
    profession: "UI/UX Designer",
    profilePic: "https://randomuser.me/api/portraits/women/32.jpg",
    description: "Creative designer who builds beautiful user interfaces with a strong focus on user experience."
  },
  {
    name: "Karan Patel",
    profession: "Data Analyst",
    profilePic: "https://randomuser.me/api/portraits/men/19.jpg",
    description: "Data-driven problem solver who loves turning raw data into actionable insights."
  },
  {
    name: "Sneha Rao",
    profession: "Digital Marketer",
    profilePic: "https://randomuser.me/api/portraits/women/77.jpg",
    description: "Helps brands grow through SEO, social media strategies, and digital marketing campaigns."
  },
  {
    name: "Vikram Singh",
    profession: "Embedded Systems Engineer",
    profilePic: "https://randomuser.me/api/portraits/men/66.jpg",
    description: "Specializes in microcontrollers, IoT systems, and low-level firmware development."
  }
];

let sum =' ';
profiles.forEach(function(elem) {
    sum=sum+`<div class="card"> 
          <img src=${elem.profilePic} alt="">
          <h2>${elem.name}</h2>
          <h3>${elem.profession}</h3>
          <p>${elem.description}</p>
        </div>`;
});
let container =document.querySelector('.container');
container.innerHTML=sum;

