// navbar code
function navbar(){
   let a=`<nav class="navbar">
            <div class="logo" Onclick="homepage()">
                <img  src="./images/57d80e534b7a29a7a6a184e260f0a6c6-removebg-preview 2 (1).png" alt="Logo">
                <span  class="logo-text">Bhai <br>Biryani</span>
            </div>
            <div class="nav-actions">
               <div class="loc1">
                    <p id="loc">Location</p>
                    <button class="order-btn" Onclick="fatcpg()"><i class="fa fa-clock-o"></i>Order Now <span><i class="fa fa-angle-down"></i></span></button>
               </div>
               <div class="loc2">
                    <p><i class="fa fa-motorcycle" aria-hidden="true"></i>Delivery</p>
               </div>
            </div>
            <ul class="nav-links">
                <li><a Onclick="searchpg()" href="#" id="searchs">Search</a></li>
                <li><a Onclick="outsec()" href="#" id="outlets">Outlets</a></li>
                <li Onclick="menusec()"><a href="#" id="menus">Menu</a></li>
                <li Onclick="batpg()"><a href="#" id="batbt">Book A Table</a></li>
            </ul>
            <div class="nav-login">
                <button class="login-btn" Onclick="loginpg()" id="loginbtn"><i class="fa fa-user-circle-o" aria-hidden="true"></i>Login</button>
            </div>
        </nav>`
    
    return a;
}

function footer(){
    let b=`   <footer class="footer mt-5">
            <div class="bg-white row py-4 px-5">
                <div class="ls col-md-4">
                    <div class="logo l1">
                        <img src="./images/57d80e534b7a29a7a6a184e260f0a6c6-removebg-preview 2 (1).png" alt="Logo">
                        <h3 class="logo-text1">Bhai <br>Biryani</h3>
                    </div>
                    <div class="my-3">
                        <p>Authentic flavours, rich spices, and the best biryani in <br>
                        town! Experience the taste of tradition with every bite.</p>
                    </div>
                    <div class="log">
                        <p><a href="#"><i class="fa fa-instagram" style="font-size:36px"></i>Instagram</a></p>
                        <p><a href="#"><i class="fa fa-facebook-square" style="font-size:36px"></i>Facebook</a></p>
                        <p><a href="#"><i class="fa fa-youtube-play" style="font-size:36px"></i>Youtube</a></p>
                    </div>
                </div>
                <div class="rs col-md-8">
                    <div class="row">
                        <div class="col-md-2">
                            <p class="hd">About</p>
                            <p>About Us</p>
                            <p>Our Specialties</p>
                            <p>News</p>
                            <p>Menu</p>
                        </div>
                        <div class="col-md-2">
                            <p class="hd">Company</p>
                            <p>Why Bhai Biryani?</p>
                            <p>Partner With Us</p>
                            <p>FAQ</p>
                            <p>Blog</p>
                        </div>
                        <div class="col-md-2">
                            <p class="hd">Support</p>
                            <p>Account</p>
                            <p>Support Center</p>
                            <p>Feedback</p>
                            <p>Contact Us</p>
                            <p>Accessibility</p>
                        </div>
                        <div class="col-md-2">
                            <p class="hd">Branches</p>
                            <p>Chennai</p>
                            <p>Coimbatore</p>
                            <p>Madurai</p>
                            <p>Trichy</p>
                        </div>
                        <div class="col-md-2">
                            <p class="hd">Get in Touch</p>
                            <p>Have questions or feedback? </p>
                             <p>We'd love to hear from you!</p>
                            <input class="Form-control" type="search" placeholder="example@gmail.com">
                        </div>
                    </div>
                </div>
            </div>
        </footer>`
    return b;
}

// Home page
var root=document.querySelector('.root');
homepage()


function homepage(){
    root.innerHTML=`${navbar()}, <div class="main">
            <div class="intro-sec">
                <div class="intro-ls">
                    <div class="intro-tx">
                        <h1>Royal <br>Biryani Bliss</h1>
                        <p>Savor the rich aroma, bold spices, and melt-<br>in-your-mouth goodness of our authentic,<br>handcrafted biryani!</p>
                    </div>
                    <div class="intro-btn">
                       <div class="btn-grp">
                             <button class="btn1">></button>
                            <button class="btn2">Order Now</button>
                       </div>
                       <div class="btn-text">
                            <p>Mutton Biryani </p>
                       </div>
                       <div class="pr">
                            <p id="pr">$15</p>
                       </div>
                    </div>
                    <div class="icn-grp">
                        <div>
                            <i class="fa fa-truck" aria-hidden="true"></i>
                            <p>Freshly <br>Made</p>
                        </div>
                        <div>
                            <i class="fa fa-truck" aria-hidden="true"></i>
                            <p>Authentic <br>Flavours
                            </p>
                        </div>
                        <div>
                            <i class="fa fa-truck" aria-hidden="true"></i>
                            <p>Fast <br>Delivery</p>
                        </div>
                    </div>
                </div>
                <div class="intro-rs">
                    <div class="big-img">
                        <div class="main-img">
                            <img src="./images/hero sectiono(biryani).png" alt="">
                            <img src="./images/hero sectiono(biryani).png" alt="">
                            <img src="./images/hero sectiono(biryani).png" alt="">
                            <img src="./images/hero sectiono(biryani).png" alt="">
                            <img src="./images/hero sectiono(biryani).png" alt="">
                        </div>
                    </div>
                    <div class="sml-imgs">
                        <div><img class="img" data-id="1" src="./images/Property 1=img4 after.png" alt=""></div>
                        <div><img class="img" data-id="2" src="./images/Property 1=img4 after.png" alt=""></div>
                        <div><img class="img" data-id="3" src="./images/Property 1=img4 after.png" alt=""></div>
                        <div><img class="img" data-id="4" src="./images/Property 1=img4 after.png" alt=""></div>
                        <div><img class="img" data-id="5" src="./images/Property 1=img4 after.png" alt=""></div>
                    </div>

                </div>
            </div>
            <div class="boom-sec">
                <div class="bhd">
                    <h1>A Taste That Tells a Story</h1>
                </div>
                <div class="boo-sec">
                    <div class="boom-txt">
                        <p>From the royal kitchens of the Mughals <br>to the bustling streets of Hyderabad, <br>
                        our biryani carries a legacy of flavour <br>and culture. Made with age-old <br>receipes fa-angle-downpremium 
                    ingredients, <br>every serving is a tribute to authenticity.</p>
                    </div>
                    <div class="boom-img">
                        <img src="./images/Property 1=img1 after.png" alt="">
                        <img src="./images/Property 1=img2 after.png" alt="">
                        <img src="./images/Property 1=img3 after.png" alt="">
                        <img src="./images/Property 1=img4 after.png" alt="">
                        <img src="./images/Property 1=img4 after.png" alt="">
                        <img src="./images/Property 1=img3 after.png" alt="">
                        <img src="./images/Property 1=img2 after.png" alt="">
                        <img src="./images/Property 1=img1 after.png" alt="">
                        <img src="./images/Property 1=img1 after.png" alt="">
                        <img src="./images/Property 1=img2 after.png" alt="">
                        <img src="./images/Property 1=img3 after.png" alt="">
                        <img src="./images/Property 1=img4 after.png" alt="">
                    </div>
                </div>
                <div class="spcl-txt">
                    <h1>What Makes Our Biryani Special?</h1>
                    <div class="inner-bx">
                        <h1>We are Famous <br>in Spice</h1>
                    </div>
                </div>
            </div>
            <div class="freci" style="background-color: #880203; color: white; padding: 5%;">
                <div class="container text-center">
                    <h1 class="hhead151">Signature Food Loved by Thousands</h1>
                </div>
                
                <div class="d-flex freci-content mt-5">
                    <div class="freci-list">
                        <div class="freci-item active">
                            <img src="./images/Property 1=img4 after.png" alt="Biryani icon" class="freciimg">
                            <span class="freciname">Biryani</span>
                        </div>
                        <div class="freci-item">
                            <img src="./images/Property 1=img4 after.png" alt="Fried Rice icon" class="freciimg">
                            <span class="freciname">Fried Rice</span>
                        </div>
                        <div class="freci-item">
                            <img src="./images/Property 1=img4 after.png" alt="Fries icon" class="freciimg">
                            <span class="freciname">Fries</span>
                        </div>
                        <div class="freci-item">
                            <img src="./images/Property 1=img4 after.png" alt="Combo icon" class="freciimg">
                            <span class="freciname">Combo</span>
                        </div>
                    </div>
                    <div class="cline"></div>
                    <div class="frecislide d-flex align-items-center">
                        <div class="slide_overall">
                                <div class="foodscrollbox">
                                    <h2 class="freci155">Hyderabadi <br> Dum Biryani</h2>
                                    <p class="freci-desc">
                                        A fragrant mix of basmati rice, <br>
                                         marinated meat, and saffron, <br> slow-cooked 
                                          to  perfection in traditional dum style.
                                    </p>
                                    <div class="orbtn">
                                        <button class="order11">></button>
                                        <button class="order12 me-2">Order Now</button>
                                        <button data-id="0" class="home12">&lt;</button>
                                        <button data-id="1" class="home12">&gt;</button>
                                    </div>
                                    <div class="biryani">
                                        <img src="./images/istockphoto-980078660-612x612-removebg-preview 1.png" alt="Hyderabadi Dum Biryani">
                                    </div>
                                </div>
                                <div class="foodscrollbox1">
                                    <h2 class="freci155">Hyderabadi <br> Dum Biryani</h2>n  
                                    <p class="freci-desc">
                                        A fragrant mix of basmati rice, <br>
                                         marinated meat, and saffron, <br> slow-cooked 
                                          to  perfection in traditional dum style.
                                    </p>
                                    <div class="orbtn">
                                        <button class="order11">></button>
                                        <button class="order12 me-2">Order Now</button>
                                        <button data-id="0" class="home12">&lt;</button>
                                        <button data-id="1" class="home12">&gt;</button>
                                    </div>
                                    <div class="biryani">
                                        <img src="./images/istockphoto-980078660-612x612-removebg-preview 1.png" alt="Hyderabadi Dum Biryani">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>   
            </div>   
            <div class="row">
                <h1 class="text-center mt-5 text-white custom1">What Our Customers Say</h1>
                <div class="customslide">
                    <div class=" cusslide cusslide1 ">
                        <p class="text-dark">"Absolutely the best biryani! The flavors are authentic, and the portions are generous"
                        </p>
                        <h5>-Aarav M.</h5>
                        <div>
                        <i class="fa fa-star-o" style="font-size:24px ;color:black"></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        </div>
                    </div>
                     <div class="cusslide cusslide2">
                        <p class="text-dark">"Absolutely the best biryani! The flavors are authentic, and the portions are generous"
                        </p>
                        <h5>-Aarav M.</h5>
                        <div>                        
                        <i class="fa fa-star-o" style="font-size:24px ;color:black"></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        </div>
                    </div>
                     <div class=" cusslide cusslide3 ">
                        <p class="text-dark">"Absolutely the best biryani! The flavors are authentic, and the portions are generous"
                        </p>
                        <h5>-Aarav M.</h5>
                        <div>
                         <i class="fa fa-star-o" style="font-size:24px ;color:black"></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        </div>
                    </div>
                     <div class=" cusslide cusslide4 ">
                        <p class="text-dark">"Absolutely the best biryani! The flavors are authentic, and the portions are generous"
                        </p>
                        <h5>-Aarav M.</h5>
                        <div>                        
                        <i class="fa fa-star-o" style="font-size:24px ;color:black"></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        </div>
                    </div>
                     <div class=" cusslide cusslide5 ">
                        <p class="text-dark">"Absolutely the best biryani! The flavors are authentic, and the portions are generous"
                        </p>
                        <h5>-Aarav M.</h5>
                        <div>                        
                        <i class="fa fa-star-o" style="font-size:24px ;color:black"></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        </div>
                    </div> 
                    <div class=" cusslide cusslide6 ">
                        <p class="text-dark">"Absolutely the best biryani! The flavors are authentic, and the portions are generous"
                        </p>
                        <h5>-Aarav M.</h5>
                        <div>                        
                        <i class="fa fa-star-o" style="font-size:24px ;color:black"></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        <i class="fa fa-star-o" style="font-size:24px;color:black""></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="homefood">
                <div class="homefood1">
                    <h1 class="hfood11">A Feast of  Flavors</h1>
                    <div class="hfood12">
                        <h1>MANDHI</h1>
                    </div>
                    <p class="hfood13">A flavorful Yemeni-style rice dish with tender, slow-cooked meat, aromatic spices, and a smoky essence,severd with tangy sauces</p>
                    <div class="orbtn">
                    <button class="order11">></button><button class="order12">Order Now</button>
                    </div>
                </div>
                <div class="homefood2"> 
                </div>
                    <img src="images/istockphoto-516328460-612x612-removebg-preview 1.png" class="homefood12" alt="">
            </div>
                  
        <div class="fq">
                <div class="fq1">
                    <h1>FAQs</h1>
                    <p>For any further inquries about our menu, orders, or catering servies,please feel to get in touch with us</p>
                    <button>Bhaibiryani03@gmail.com</button>
                </div>
                <div class="fq2">
                    <div class="qs qs1">
                        <div class="qsbtn my-3" data-bs-toggle="collapse" data-bs-target="#demo" ><p>How can i place an order?</p><p><i class="fa fa-angle-down" style="font-size:24px;color:black;"></i></p></div>
                        <div id="demo" class="collapse">
                            <p>Yes! Coding is like building with blocks. You can learn step by step ,even i you're new. </p>
                        </div>   
                    </div>
                    <div class="qs qs1">
                        <div class="qsbtn my-3" data-bs-toggle="collapse" data-bs-target="#demo1" ><p>Do you offer home delivery?</p><p><i class="fa fa-angle-down" style="font-size:24px;color:black;"></i></p></div>
                        <div id="demo1" class="collapse">
                            <p>Yes! Coding is like building with blocks. You can learn step by step ,even i you're new. </p>
                        </div>   
                    </div>
                    <div class="qs qs1">
                        <div class="qsbtn my-3" data-bs-toggle="collapse" data-bs-target="#demo2" ><p>Can i customize my biryani?</p><p><i class="fa fa-angle-down" style="font-size:24px;color:black;"></i></p></div>
                        <div id="demo2" class="collapse">
                            <p>Yes! Coding is like building with blocks. You can learn step by step ,even i you're new. </p>
                        </div>   
                    </div>
                    <div class="qs qs1">
                        <div class="qsbtn my-3" data-bs-toggle="collapse" data-bs-target="#demo3"  ><p>Do you have family packs or bulks orders?</p><p><i class="fa fa-angle-down" style="font-size:24px;color:black;"></i></p></div>
                        <div id="demo3" class="collapse">
                            <p>Yes! Coding is like building with blocks. You can learn step by step ,even i you're new. </p>
                        </div>   
                    </div>
                    <div class="qs qs1">
                        <div class="qsbtn my-3" data-bs-toggle="collapse" data-bs-target="#demo4" ><p>What payment options do you accept?</p><p><i class="fa fa-angle-down" style="font-size:24px;color:black;"></i></p></div>
                        <div id="demo4" class="collapse">
                           <p>Yes! Coding is like building with blocks. You can learn step by step ,even i you're new. </p>
                        </div>   
                    </div>
                    <div class="qs qs1">
                        <div class="qsbtn my-3" data-bs-toggle="collapse" data-bs-target="#demo5" ><p>What if i have an issue with my order</p><p><i class="fa fa-angle-down" style="font-size:24px;color:black;"></i></p></div>
                        <div id="demo5" class="collapse">
                            <p>Yes! Coding is like building with blocks. You can learn step by step ,even i you're new. </p>
                        </div>   
                    </div>
                    <div class="qs qs1">
                        <div class="qsbtn my-3" data-bs-toggle="collapse" data-bs-target="#demo6" ><p>How can i contact customer supports?</p><p><i class="fa fa-angle-down" style="font-size:24px;color:black;"></i></p></div>
                        <div id="demo6" class="collapse">
                            <p>Yes! Coding is like building with blocks. You can learn step by step ,even i you're new. </p>
                        </div>   
                    </div>
               </div>
        </div>,${footer()}`
    
}

// image slide
const imgs=document.querySelectorAll('.img')
let imgid=1

imgs.forEach(img=>{
    img.addEventListener('click',()=>{
        imgid=img.dataset.id;
        moveimage()
    })
})

function moveimage(){
    const display=document.querySelector('.main-img img:first-child').clientWidth;
    let width=(imgid-1)*display;
    const imgframe=document.querySelector('.main-img')
    imgframe.style.transform=`translateX(${-width}px)`
}


// skew section funtions

// button bg
var brbtns=document.querySelectorAll('.freci-item');
brbtns.forEach(btn=>{
    btn.addEventListener('click',function (){
        brbtns.forEach(btn=>{
            btn.classList.remove('active')
        })
        btn.classList.add('active')
    })
})

// skew scroller
const skewbtns=document.querySelectorAll('.home12')
btnid=0

skewbtns.forEach(btns=>{
    btns.addEventListener('click',()=>{
        btnid=btns.dataset.id;
        moveskew()
    })
})

function moveskew(){
        const img1=document.querySelector('.foodscrollbox');
        const img2=document.querySelector('.foodscrollbox1');
    if(btnid==1){
        img1.style.transform=`translateX(-100rem)`
        img1.style.opacity='0'
        img2.style.transform=`translateX(-100%) skewX(30deg)`
        img2.style.opacity='1'
    }
    else{
        img1.style.transform=`translateX(0.1rem) skewX(30deg)`
        img1.style.opacity='1'
        img2.style.transform=`translateX(100%) skewX(30deg)`   
        img2.style.opacity='0'  
    }


}
// Menu page
function menusec(){
    root.innerHTML=`${navbar()},
                     <div class="menu-main">
            <div class="bnr">
                <img src="./images/WhatsApp Image 2025-08-29 at 9.13.49 AM.jpeg" alt="">
            </div>
        </div>
        <div class="overall">
            <h1>Offers</h1>
            <div class="off-imgs row">
                <img class="col-3 offd" src="./images/WhatsApp Image 2025-08-29 at 9.22.27 AM.jpeg" alt="">
                <img class="col-3 offd" src="./images/WhatsApp Image 2025-08-29 at 9.22.38 AM.jpeg" alt="">
                <img class="col-3 offd" src="./images/WhatsApp Image 2025-08-29 at 9.22.27 AM.jpeg" alt="">
                <img class="col-3 offd" src="./images/WhatsApp Image 2025-08-29 at 9.22.38 AM.jpeg" alt="">
            </div>
            <div class="cat">
                <h1>Categories</h1>
                <div class="cat-boxes row">
                    <div class="cat-box m-auto col-3">
                        <img src="./images/WhatsApp Image 2025-08-29 at 9.24.35 AM (1).jpeg" alt="">
                        <p>Lunch Combo Starting <br>@299</p>
                    </div>
                    <div class="cat-box m-auto col-3">
                        <img src="./images/WhatsApp Image 2025-08-29 at 9.24.35 AM.jpeg" alt="">
                        <p>Hyderabadi Biryani<p>
                    </div>
                    <div class="cat-box m-auto col-3">
                        <img src="./images/WhatsApp Image 2025-08-29 at 9.24.36 AM.jpeg" alt="">
                        <p>Everyday Biryani <br>Combos</p>
                    </div>
                    <div class="cat-box m-auto col-3">
                        <img src="./images/WhatsApp Image 2025-08-29 at 9.24.35 AM (2).jpeg" alt="">
                        <p>Kebabs</p>
                    </div>
                </div>
            </div>
            <div class="combo">
                <h1>Lunch Combos starting @299</h1>
                <div class="com-box row ">
                    <div class="card c1 col-md-4 mx-3 p-0" id="prodbox">
                        <div class="card-body p-0">
                            <img src="./images/dal.jpeg" alt="">
                            <p class="p-des">Da Makhani [400gms] + 4 Rumali Roti + [1pc] Gulab Jamun</p>
                            <p class="c-b">504 people ordered in the last week</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6 ppr">₹299</h5>
                            <button Onclick="adcrt()" class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card c1 col-md-4 mx-3 p-0 ">
                        <div class="card-body p-0">
                            <img src="./images/veg br combo.jpeg" alt="">
                            <p class="p-des">Da Makhani [400gms] + 4 Rumali Roti + [1pc] Gulab Jamun</p>
                            <p class="c-b">504 people ordered in the last week</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6 ppr">₹299</h5>
                            <button Onclick="adcrt()" class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="biryani-sec">
                <h1>Hyderabadi Biryani</h1>
                <div class="bir-box row">
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img id="vb" src="./images/veg br.png" alt="">
                            <p class="p-des0">Veg Hyderabadi Biryani [1/2 Kg]</p>
                            <p class="p-des1">Serves 1-2 Fresh vegetables are maintained in a <br> minute of
                            freshly ground BBK spices & layered <br> with long grain 
                            basmati rice in the handi and slow cooked.</p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹389</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg dum br.png" alt="">
                            <p class="p-des0">Veg Hyderabadi Dum Biryani [1 Kg]</p>
                            <p class="p-des1">Serves 1-2 Fresh vegetables are maintained in a <br> minute of
                            freshly ground BBK spices & layered <br> with long grain 
                            basmati rice in the handi and slow cooked.</p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹699</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg br.png" alt="">
                            <p class="p-des0">Veg Hyderabadi Biryani [1/2 Kg]</p>
                            <p class="p-des1">Serves 1-2 Fresh vegetables are maintained in a <br> minute of
                            freshly ground BBK spices & layered <br> with long grain 
                            basmati rice in the handi and slow cooked.</p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹699</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/paneer dum br.png" alt="">
                            <p class="p-des0">Paneer Hyderabadi Dum [1/2 Kg]</p>
                            <p class="p-des1">Serves 1-2 Fresh vegetables are maintained in a <br> minute of
                            freshly ground BBK spices & layered <br> with long grain 
                            basmati rice in the handi and slow cooked.</p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹429</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/1kg paneer.png" alt="">
                            <p class="p-des0">[1kg] Paneer Hyderabadi Dum [1/2 Kg]</p>
                            <p class="p-des1">Serves 1-2 Fresh vegetables are maintained in a <br> minute of
                            freshly ground BBK spices & layered <br> with long grain 
                            basmati rice in the handi and slow cooked.</p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹759</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg br.png" alt="">
                            <p class="p-des0">Veg Hyderabadi Biryani [1/2 Kg]</p>
                            <p class="p-des1">Serves 1-2 Fresh vegetables are maintained in a <br> minute of
                            freshly ground BBK spices & layered <br> with long grain 
                            basmati rice in the handi and slow cooked.</p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹699</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <h1>Everyday Biryani Combos</h1>
                <div class="com-box row ">
                    <div class="card c1 col-md-4 mx-3 p-0" id="prodbox">
                        <div class="card-body p-0">
                            <img src="./images/dal.jpeg" alt="">
                            <p class="p-des0">Veg Biryani Combo</p>
                            <p class="p-des1">Veg Hyderabadi Biryani [1/2 kg] + choice of veg <br> galouti 
                            kebab / Crispy Corn Sticks + 2 thumbs Up [250 ml]</p>
                            <p class="c-b">504 people ordered in the last week</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6 ppr">₹729</h5>
                            <button Onclick="adcrt()" class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card c1 col-md-4 mx-3 p-0 ">
                        <div class="card-body p-0">
                            <img src="./images/veg br combo.jpeg" alt="">
                            <p class="p-des0">Paneer Biryani Combo</p>
                            <p class="p-des1">Paneer Hyderabadi Biryani [1/2 kg] + choice of veg <br> galouti 
                            kebab / Crispy Corn Sticks + 2 thumbs Up [250 ml]</p>
                            <p class="c-b">504 people ordered in the last week</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6 ppr">₹738</h5>
                            <button Onclick="adcrt()" class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="kebabs-sec">
                <h1>Kebabs</h1>
                <div class="kebabs-box row">
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg plat.jpeg" alt="">
                            <p class="p-des0">Veg Platter + 2 X Rumali Rotti</p>
                            <p class="p-des1">Includes: 4 pcs veg Golouti, 4 pcs Kaju Seekh, 3 pcs <br> Crispy 
                            Corn Stick, 4 pcs Kasturi Paneer. Served with spicy </p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹649</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/crispy corn stick.jpeg" alt="">
                            <p class="p-des0">Crispy Corn Stick [6 pcs]</p>
                            <p class="p-des1">Includes: 4 pcs veg Golouti, 4 pcs Kaju Seekh, 3 pcs <br> Crispy 
                            Corn Stick, 4 pcs Kasturi Paneer. Served with spicy </p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹649</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg plat.jpeg" alt="">
                            <p class="p-des0">Veg Hyderabadi Biryani [1/2 Kg]</p>
                            <p class="p-des1">Includes: 4 pcs veg Golouti, 4 pcs Kaju Seekh, 3 pcs <br> Crispy 
                            Corn Stick, 4 pcs Kasturi Paneer. Served with spicy </p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹699</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg galouti.jpeg" alt="">
                            <p class="p-des0">Veg Galouti Kebab[6 Pcs]</p>
                            <p class="p-des1">Includes: 4 pcs veg Golouti, 4 pcs Kaju Seekh, 3 pcs <br> Crispy 
                            Corn Stick, 4 pcs Kasturi Paneer. Served with spicy </p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹329</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg kaju.jpeg" alt="">
                            <p class="p-des0">Veg Kaju Seekh [250 gms]</p>
                            <p class="p-des1">Includes: 4 pcs veg Golouti, 4 pcs Kaju Seekh, 3 pcs <br> Crispy 
                            Corn Stick, 4 pcs Kasturi Paneer. Served with spicy </p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹339</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                    <div class="card col-md-3 mx-3 p-0">
                        <div class="card-body p-0">
                            <img src="./images/veg plat.jpeg" alt="">
                            <p class="p-des0">Veg Hyderabadi Biryani [1/2 Kg]</p>
                            <p class="p-des1">Includes: 4 pcs veg Golouti, 4 pcs Kaju Seekh, 3 pcs <br> Crispy 
                            Corn Stick, 4 pcs Kasturi Paneer. Served with spicy </p>
                            <p class="c-b1">504 people ordered in the last week</p>
                            <p class="off">Get Rs 120 OFF | Use code: BBK120</p>
                        </div>
                        <div class="row p-5 ca-bt">
                            <h5 class="col-6">₹699</h5>
                            <button class="btn-sm col-6 bg-warning">Add +</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="cities">
                <h1>Biryani By Kilo - Cities We are Serving</h1>
                <div class="city-box mx-3 row">
                    <div class="col-3">
                        <p>Amritsar</p>
                        <p>Chandigar</p>
                        <p>Gurgaon</p>
                        <p>Gorakhpur</p>
                    </div>
                    <div class="col-3">
                        <p>Agra</p>
                        <p>Dhanbad</p>
                        <p>Ghaziabad</p>
                        <p>Gwaliar</p>
                    </div>
                    <div class="col-3">
                        <p>Bhopal</p>
                        <p>Durgapur</p>
                        <p>Greater Noida</p>
                        <p>Goa</p>
                    </div>
                    <div class="col-3">
                        <p>Bhudaneswar</p>
                        <p>Dehradun</p>
                        <p>Guwahati</p>
                        <p>Hyderabad</p>
                    </div>
                </div>
            </div>
        </div>,
        ${footer()}`

    //offer section click events
    let offbtns=document.querySelectorAll('.offd'); 
    offbtns.forEach(btn=>{
        btn.addEventListener('click',offer)
    })

    //overall add to cart function 
    let addbtn=document.querySelectorAll(".btn-sm");
    addbtn.forEach(button=>{
        button.addEventListener('click',(event)=>{
            const card = event.target.closest('.card');
            console.log(card);
            if (card) {
                const productName = card.querySelector('.p-des0, .p-des').textContent.trim();
                const cleanprodnm=productName.replace(/\s*\[.*Kg\]/g, '');
                const productPricetxt =card.querySelector('.ca-bt h5').textContent.trim();
                const cleanprodprice=productPricetxt.replace(/[^0-9.]/g, '');
                const productPrice=parseInt(cleanprodprice);
                const productImage = card.querySelector('.card-body img').src;

                var a=new Object();
                a.name=cleanprodnm;
                a.price=productPrice;
                a.kgprice=productPrice*2;
                a.img=productImage
                adcrt(a);
            }
        })
        
    })

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    return;

}

// offer popup
function offer(){
    root.innerHTML=`<div class="modal-overlay">
    <div class="modal-content">
        <div class="modal-header">
            <h2>Offer Details</h2>
            <button class="close-button">&times;</button>
        </div>
        <div class="offer-banner">
            <img src="./images/offerimg.jpeg" alt="Offer Image">
            <div class="offer-text">
                <p>FLAT 25% OFF on Take Away Orders</p>
                <p class="small-text">No minimum order amount</p>
            </div>
        </div>
        <p>Now get FLAT 25% OFF on all Take Away Orders for website and APP</p>
        <div class="terms-conditions">
            <h3>Terms and condition</h3>
            <ol>
                <li>This Coupon code can be applied only once in 2 hours</li>
                <li>Offer valid on BBK APP and website only</li>
                <li>This offer cannot be clubbed with any other offer.</li>
                <li>Offer not valid on combos or already discounted offer.</li>
                <li>Offer applicable on min. order amount of Rs 199 & above.</li>
                <li>Max discount Rs 3000 per order.</li>
            </ol>
        </div>
    </div>
</div>`
    let clsbtn=document.querySelector('.close-button');
    clsbtn.addEventListener('click',()=>menusec());
}



// add to cart
 var cartitems=[];
function adcrt(pn){ 
    root.innerHTML=` <div class="addcarts">
        <div class="addcard">
            <button class="close-modal-btn">X</button>
            <div class="addcard1">
                <img class="addimg" src="${pn.img}">
                <div class="crd1nm">
                    <h3 class="addhead ">${pn.name}</h3>
                    <h2>₹${ pn.price}</h2>
                </div>
                <div class="prepare row">
                    <p class="col-4">Preparation: 15min</p>
                    <p class="col-4">Serves 1-2</p>
                    <p class="col-4">504 people ordered</p>
                </div>
            </div>
           <div class='adc2'>
            <div class="addcard2">
                <div class="addhead">Choose Quantity (select any 1)</div>
                <div class="choose-quantity mt-4">
                    <div class="d-flex justify-content-between mb-3">
                        <div>
                            <label for="biryani-size">${pn.name }  [1/2 Kg]</label>
                        </div>
                        <span>₹${ pn.price}</span>
                        <input type="radio" id="half-kg" class="kg" data-id="1" name="biryani-size" value="${pn.price}">
                    </div>
                    <div class="d-flex justify-content-between">
                        <div>
                            <label for="biryani-size">${pn.name } [1 Kg]</label>
                        </div>
                        <span>₹${ pn.kgprice}</span>
                        <input type="radio" id="one-kg" class="kg" data-id="2" name="biryani-size" value="${pn.kgprice}">
                    </div>
                </div>

                <div class="addhead mt-5">Choose your free Accompaniment</div>
                <div class="freeacco mt-3">
                    <div class="freeimg mb-3">
                        <div class="acc-imgs">
                            <img class="raitaimg" src="./images/WhatsApp Image 2025-08-29 at 9.24.35 AM (1).jpeg" alt="">
                            <p class="freetext mt-2">Raita.</p>
                        </div>
                        <div class="d-flex align-items-center">
                            <span>$0</span>
                            <input type="radio" name="accompaniment" >
                        </div>
                    </div>
                    <div class="freeimg mb-3">
                        <div class='acc-imgs'>
                            <img class="raitaimg " src="./images/WhatsApp Image 2025-08-29 at 9.24.35 AM (1).jpeg" alt="">
                            <p class="freetext mt-2">Salna.</p>
                        </div>
                        <div class="d-flex align-items-center">
                            <span>$0</span>
                            <input type="radio" name="accompaniment">
                        </div>
                    </div>
                    <div class="freeimg">
                        <div class="acc-imgs">
                            <img class="raitaimg" src="./images/WhatsApp Image 2025-08-29 at 9.24.35 AM (1).jpeg" alt="">
                            <p class="freetext mt-2">I Love Biryani without <br> adding anything</p>
                        </div>
                        <div class="d-flex align-items-center">
                            <span>$0</span>
                            <input type="radio" name="accompaniment">
                        </div>
                    </div>
                </div>
                
            </div>
            <div class="addrate">
                <div class="d-flex align-items-center adov">
                    <button class="btn minus">-</button>
                    <input class="addinput" Onchange="qntyty()" type="number" id="oqnty" value="1">
                    <button class="btn plus">+</button>
                </div>
                <button class="addorder">Add Item ₹<span id="frtc"></span></button>
            </div>
        </div>
    </div>
</div>`

   console.log(cartitems)
    const closeModalBtn = document.querySelector('.close-modal-btn');
    const modal = document.querySelector('.addcarts');
    const quantityInput = modal.querySelector('.addinput');
    const minusbtn=modal.querySelector('.minus');
    const plusbtn=modal.querySelector('.plus');

        // Quantity buttons functionality
    plusbtn.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        quantityInput.value = value + 1;
        fpr()
    });

    minusbtn.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value > 1) {
            quantityInput.value = value - 1;
            fpr()
        }
        
      });
    closeModalBtn.addEventListener('click', () => {
        root.innerHTML=menusec();
    });

    // input value change
    quantityInput.addEventListener('input',fpr)
   
    // Briyani kg selection radio function
    var kgbtns=document.querySelectorAll(".kg");
    var cp=pn.price;
    kgbtns.forEach(btn=>{
        btn.addEventListener('change',(e)=>{
            cp=parseInt(e.target.value)
            fpr()
        })
    })
     
    // final rate
    function fpr(){
        const value=parseInt(quantityInput.value);
        const frt=cp*value;
        document.getElementById('frtc').textContent=frt;
    }

    // Final details of the ordered food

    var additembtn=document.querySelector('.addorder');
    additembtn.addEventListener('click',()=>{
        const ssr=document.querySelector("input[name='biryani-size']:checked").dataset.id;
        let itemsz;
        if(ssr==1){
            itemsz='[1/2 kg]'
        }
        else{
            itemsz='[1 kg]'
        }
        const itempr=cp;
        const itemqn=parseInt(quantityInput.value);
        const itemtpr=parseInt(document.getElementById('frtc').textContent);

        let existingitem=cartitems.find(val=>val.name==pn.name && val.kg==itemsz);
        if(existingitem){
            existingitem.quantity+=itemqn;
            existingitem.totalPrice+=itemtpr;        
        }   
        else{
            cartitems.push({
                name:pn.name.trim(),
                kg:itemsz,
                quantity: itemqn,
                price: itempr,
                totalPrice: itemtpr
            });
        }
        console.log(cartitems);
        alert('Your item added Successfully')


    })

    
}
// additembtn.addEventListener('click',()=>{


// })

// final add to cart book order page
function fatcpg(){

        var dc=39;
        var pc=25;
        var sgst=21;
        var cgst=21;
        var gt;
  

    root.innerHTML=`${navbar()},<div class="ovrldv">
    <header class="header">
        <button class="bkbtn"><</button>
        <h1 class="page-title">Checkout</h1>
    </header>
   <div class="checkout-container">
        <section class="left-panel">
            <div class="cardf profile-card">
                <div class="card-content">
                        <h2 class="card-title">Sri Ram, 7408564910</h2>
                        <p class="card-subtitle">Your Details</p>
                </div>
            </div>
            <div class="cardf address-card">
                <div class="delivery-options">
                    <label class="radio-label">
                        <input type="radio" name="deliveryOption" value="now" checked>
                        <span>Delivery Now</span>
                    </label>
                    <label class="radio-label">
                        <input type="radio" name="deliveryOption" value="later">
                        <span>Delivery Later</span>
                    </label>
                </div>
                <h2 class="card-title">Choose a delivery address</h2>
                <div class="abb">
                    <button class="add-address-button">Add Address</button>
                </div>
            </div>
            <div class="cardf payment-card1">
                <h2 class="card-title">Payment</h2>
                <button class="payment-button" Onclick="payment()">Make Payment</button>
            </div>
        </section>
        <section class="right-panel">
            <header class="panel-header">
                <h2 class="panel-title">Your Cart</h2>
                <button class="remove-all-button">Remove all items</button>
            </header>
            <div class="cart-items">
               
            </div>
            <div class="info-box">
                <div class="info-content">
                    <svg xmlns="http://www.w3.org/2000/svg" class="info-icon" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8.186 1.113v12.083l4.646-4.646L8.186 1.113zM15 11.5V14h-1.5v-2.5zm1-3.5L8.186 0 0 8l7.986 8L16 8zM15.5 14L8 6.5l-7.5 7.5V16h15zM1 14h1.5v2H1zm1.5-3.5H1v3.5h15v-3.5H14.5zM15 14h-1.5v2H15zM8 15.5l-6-6V14l6 6V15.5z"/>
                    </svg>
                    <div>
                        <p class="info-title">Add Anch Box</p>
                        <p class="info-description">Our mini Angsethis provides extra 8-10 minutes of dum to your Biryani right before serving. Free with Every Biryani Order.</p>
                    </div>
                </div>
                <div class="info-action">
                    <input type="checkbox">
                    <span class="free-text">FREE</span>
                </div>
            </div>
            <div class="instruction-box">
                <p class="instruction-title">Add Kitchen instruction</p>
                <textarea class="instruction-textarea" rows="2" placeholder="Write instruction here"></textarea>
            </div>
            <div class="info-box offer-box">
                <div class="info-content">
                    <svg xmlns="http://www.w3.org/2000/svg" class="info-icon offer-icon" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M2 1a1 1 0 0 0-1 1v4.586a1 1 0 0 0 .293.707l7 7a1 1 0 0 0 1.414 0l4.586-4.586a1 1 0 0 0 0-1.414l-7-7A1 1 0 0 0 2 1zm1 3.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>
                    </svg>
                    <p class="info-title">Add Offer / Refer Code</p>
                </div>
                <button class="apply-offer-button">Apply Offer</button>
            </div>
            <div class="info-box loyalty-box">
                <div class="info-content">
                    <i class="fa-solid fa-hand-holding loyalty-rate"></i>
                    <div>
                        <p class="loyalty-ratei">1$ = 1 Points</p>
                        <p class="loyalty-title">BBK Loyalty <span class="loyalty-note">(Your Points - 100)</span></p>
                        <p class="loyalty-description">Use Points (79.80) to get $79.80 discount</p>
                        <a href="#" class="learn-more-link">Know more</a>
                    </div>
                </div>
                <input type="checkbox">
            </div>
            <div class="info-box donation-box">
                <div class="info-content">
                    <svg xmlns="http://www.w3.org/2000/svg" class="info-icon donation-icon" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8.5 1.708l.196.224a.5.5 0 0 1 .753.076l3.52 4.108a.5.5 0 0 1 .092.427L14.53 10a.5.5 0 0 1-.5.5h-2.5a.5.5 0 0 1-.5-.5v-1.5a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5V10a.5.5 0 0 1-.5.5h-2.5a.5.5 0 0 1-.5-.5L1.47 6.33a.5.5 0 0 1 .092-.427l3.52-4.108a.5.5 0 0 1 .753-.076L7.5 1.708V.5a.5.5 0 0 1 .5-.5zm-4.49 1.111L1.259 5.88l3.125 3.655a.5.5 0 0 1-.092.427l-3.52 4.108a.5.5 0 0 1-.753-.076L-.5 10.792V.5a.5.5 0 0 1 .5-.5zm.5 1.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 1 0 3z"/>
                    </svg>
                    <div>
                        <p class="info-title">Make a Donation</p>
                        <p class="info-description">Support NGOs working on empowering women & fostering <br> environmental sustainability</p>
                        <a href="#" class="learn-more-link">Know more</a>
                    </div>
                </div>
                <div class="info-action">
                    <input type="checkbox">
                    <span class="donation-amount">$2</span>
                </div>
            </div>
            <div class="billing-details">
                <h2 class="billing-title">Billing Details</h2>
                <div class="billing-item">
                    <p>Sub Total</p>
                    <p class="ftotal">$</p>
                </div>
                <div class="billing-item">
                    <p>Delivery Charges</p>
                    <p>$${dc}</p>
                </div>
                <div class="billing-item">
                    <p>Packing charge</p>
                    <p>$${pc}</p>
                </div>
                <div class="billing-item">
                    <p>CGST (2.5%)</p>
                    <p>$${cgst}</p>
                </div>
                <div class="billing-item">
                    <p>SGST (2.5%)</p>
                    <p>$${sgst}</p>
                </div>
            </div>
        </section>
    </div>
</div>
`

    document.querySelector(".remove-all-button").addEventListener('click',()=>{
        cartitems=[];
        document.querySelector('.cart-items').innerHTML=''
    });
 let a=document.querySelector(".bkbtn");
 a.addEventListener('click',homepage);
// cartitems.reduce((total, item) => total + item.totalPrice, 0)
var subtotal=0;
    var fsbt=[];

        // to send data to create cart in final cart checkout page
        cartitems.forEach(prod=>{
            var ci=document.querySelector('.cart-items');
            var itmcd=document.createElement('div');
            itmcd.className='item-card';
            ci.appendChild(itmcd);
            var itmdt=document.createElement('div');
            itmdt.className='item-details';
            itmcd.appendChild(itmdt);
            itmdt.innerHTML=`<h3 class="item-name">${prod.name}</h3>
                                <p class="item-note"></p>`;
            var ipq=document.createElement('div');
            ipq.className='item-price-quantity';
            itmcd.appendChild(ipq);
            ipq.innerHTML=`<span class="price">₹${prod.totalPrice}</span>
                        <div class="quantity-control">
                            <button class="quantity-button1">-</button>
                            <input type="number" class="quantity1">
                            <button class="quantity-button2">+</button>
                        </div>`;
            let minusBtn = ipq.querySelector('.quantity-button1');
        let plusBtn = ipq.querySelector('.quantity-button2');
        let quantityInput = ipq.querySelector('.quantity1');
        quantityInput.value=prod.quantity;
        const totalItemPriceSpan = ipq.querySelector('.price');
        document.querySelector('.ftotal').textContent=prod.totalPrice+dc+pc+sgst+cgst;

        function calfsbt(){
            let a=document.querySelectorAll(".price");
            fsbt=[];         
            a.forEach(val=>{
                
                let a=val.textContent;
                let b=a.replace('₹', '');
                let c=Number(b);
                fsbt.push(c);
            })
        }
        calfsbt();
        
            // Function to update the price based on quantity
            let updatePrice = () => {
                let newQuantity = parseInt(quantityInput.value);
                if (newQuantity < 1) {
                    quantityInput.value = 1;
                    return;
                }
                // Update the product object in the cartitems array
                prod.quantity = newQuantity;
                prod.totalPrice = prod.price * newQuantity;
                // Update the displayed total price
                totalItemPriceSpan.textContent = `${prod.totalPrice}`;
                document.querySelector('.ftotal').textContent=prod.totalPrice+dc+pc+sgst+cgst;
             
            };

            // Add event listeners
            minusBtn.addEventListener('click', () => {
                let value = parseInt(quantityInput.value);
                if (value > 1) {
                    quantityInput.value = value - 1;
                    updatePrice();
                       ubdtls();
                }
            });

            plusBtn.addEventListener('click', () => {
                let value = parseInt(quantityInput.value);
                quantityInput.value = value + 1;
                updatePrice();
                   ubdtls();
            });

            quantityInput.addEventListener('input', () => {
                updatePrice(),
                ubdtls();
            });
});
}




// outlets page
function outsec(){
    root.innerHTML=`${navbar()},
     <div class="bat-main1">
            <div class="user-bx">
                <div class="log-bx">
                    <i class="fa fa-user-circle-o" style="font-size:36px"></i>
                </div>
                <div class="user-nm">
                    <h2>User1</h2>
                    <a href="#">Edit Profile</a>
                </div>
            </div>
            <div class="srch-box">
                <div class="srch">
                    <input type="search" placeholder="store location">
                    <p>Bhai Biryani - Outlets</p>
                </div>
                <button>All Store</button>
                <button>Near by store</button>
                <button>Dine in stores</button>
            </div>
            <div class="boxes-out">
            </div>
        </div>,${footer()}`
    
        // box creation function
        var cities=['Chennai','Madurai','Tambaram','Amritsor','Agra','Bhopal','Bhuvaneswar','Chandigarh','Dhanbad','Durgapur',
        'Dehradun','Goa','Hyderabad','Guwahati','Gwalior','Greater Noida','Gorakhpur','Ghoziabad'];
        var boxout=document.querySelector(".boxes-out");
        if(boxout){
            cities.forEach(cityname=>{
                var box=document.createElement('div');
                box.className='box';
                boxout.appendChild(box);
                var boxls=document.createElement('div');
                boxls.className='box-ls';
                box.appendChild(boxls);
                var b_logo=document.createElement('div');  console.log(b_logo)
                b_logo.className='b-logo';
                boxls.appendChild(b_logo);
                var limg=document.createElement('img');
                limg.src="./images/57d80e534b7a29a7a6a184e260f0a6c6-removebg-preview 2 (1).png";
                b_logo.appendChild(limg);
                var ltxt=document.createElement('span');
                ltxt.className='logo-text';
                ltxt.innerHTML=`<p>Bhai <br>Biryani</p>`
                b_logo.appendChild(ltxt);
                var boxrs=document.createElement('div');
                boxrs.className='box-rs';
                box.appendChild(boxrs);
                var rsls=document.createElement('div');
                rsls.className='rs-txt';
                boxrs.appendChild(rsls);
                let h2=document.createElement('h2')
                h2.textContent=`Bhai Biryani - ${cityname}`;
                rsls.appendChild(h2);
                let p=document.createElement('p');
                p.textContent='10 am to 5 pm';
                rsls.appendChild(p)
                var rsrs=document.createElement('div');
                rsrs.className='rs-btn';
                boxrs.appendChild(rsrs);
                let btn=document.createElement('button');
                btn.textContent='Book a Table';
                rsrs.appendChild(btn);
                btn.addEventListener('click',batpg);
                let btn1=document.createElement('button');
                btn1.textContent='Get a Direction';
                rsrs.appendChild(btn1);
                btn1.addEventListener('click',map);
            })
        }
        else{
            console.log('not found')
        }
}

// Book a table selection page
function batpg(){
    root.innerHTML=`${navbar()},
        <div class="sl-main">
            <div class="sl-ls">
                <div class="ls-txt">
                   <div>
                        <div class="gr"></div>
                        <h5>Available</h5>
                   </div>
                   <div>
                        <div class="rd"></div>
                        <h5>Booked</h5>
                   </div>
                </div>
                <div class="dt-box">

                </div>
            </div>
            <div class="sl-rs">
                <div class="rs-ls">
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>2</span></i>
                        </div>
                        <div class="table" >
                            <div class="seat s-t"></div>
                            <div class="seat s-b"></div>
                            <div class="t-m">Table 1</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>3</span></i>
                        </div>
                        <div class="table">
                            <div class="seat s-t"></div>
                            <div class="seat s-r"></div>
                            <div class="seat s-b"></div>
                            <div class="t-m">Table 2</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>4</span></i>
                        </div>
                        <div class="table">
                            <div class="seat s-t"></div>
                            <div class="seat s-r"></div>
                            <div class="seat s-b"></div>
                            <div class="seat s-l"></div>
                            <div class="t-m">Table 3</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>4</span></i>
                        </div>
                        <div class="table">
                            <div class="seat s-t"></div>
                            <div class="seat s-r"></div>
                            <div class="seat s-b"></div>
                            <div class="seat s-l"></div>
                            <div class="t-m">Table 4</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>6</span></i>
                        </div>
                        <div class="table t-md">
                            <div class="seat rst s-t"></div>
                            <div class="seat rst s-rt"></div>
                            <div class="seat rst s-rb"></div>
                            <div class="seat rst s-b"></div>
                            <div class="seat rst s-lt"></div>
                            <div class="seat rst s-lb"></div>
                            <div class="t-m">Table 5</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>7</span></i>
                        </div>
                        <div class="table t-md t-md1">
                            <div class="seat rst s-t"></div>
                            <div class="seat rst s-rst"></div>
                            <div class="seat rst s-rsm"></div>
                            <div class="seat rst s-rsb"></div>
                            <div class="seat rst s-lst"></div>
                            <div class="seat rst s-lsm"></div>
                            <div class="seat rst s-lsb"></div>
                            <div class="t-m">Table 6</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>8</span></i>
                        </div>
                        <div class="table t-md t-lg">
                            <div class="seat rst s-t1"></div>
                            <div class="seat rst s-t2"></div>
                            <div class="seat rst s-t3"></div>
                            <div class="seat rst s-r"></div>
                            <div class="seat rst s-b1"></div>
                            <div class="seat rst s-b2"></div>
                            <div class="seat rst s-b3"></div>
                            <div class="seat rst s-l"></div>
                            <div class="t-m">Table 7</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>8</span></i>
                        </div>
                        <div class="table t-md t-lg">
                            <div class="seat rst s-t1"></div>
                            <div class="seat rst s-t2"></div>
                            <div class="seat rst s-t3"></div>
                            <div class="seat rst s-r"></div>
                            <div class="seat rst s-b1"></div>
                            <div class="seat rst s-b2"></div>
                            <div class="seat rst s-b3"></div>
                            <div class="seat rst s-l"></div>
                            <div class="t-m">Table 8</div>
                        </div>
                    </div>
                    <div class="l-btn">
                        <button>Confirm</button>
                    </div>
                </div>
                <div class="rs-rs">
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>2</span></i>
                        </div>
                        <div class="table r-tb">
                            <div class="seat s-t"></div>
                            <div class="seat s-b"></div>
                            <div class="t-m">Table 1</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>4</span></i>
                        </div>
                        <div class="table rst r-tb">
                            <div class="seat rst s-t"></div>
                            <div class="seat rst s-r"></div>
                            <div class="seat rst s-b"></div>
                            <div class="seat rst s-l"></div>
                            <div class="t-m">Table 2</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>4</span></i>
                        </div>
                        <div class="table rst r-tb">
                            <div class="seat rst s-t"></div>
                            <div class="seat rst s-r"></div>
                            <div class="seat rst s-b"></div>
                            <div class="seat rst s-l"></div>
                            <div class="t-m">Table 3</div>
                        </div>
                    </div>
                    <div class="tbx">
                        <div class="t-lbl">
                            <i class="fa fa-user" aria-hidden="true"><span>8</span></i>
                        </div>
                        <div class="table rst r-tb">
                            <div class="seat rst s-t"></div>
                            <div class="seat rst s-1"></div>
                            <div class="seat rst s-r"></div>
                            <div class="seat rst s-3"></div>
                            <div class="seat rst s-b"></div>
                            <div class="seat rst s-5"></div>
                            <div class="seat rst s-l"></div>
                            <div class="seat rst s-7"></div>
                            <div class="t-m">Table 4</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`


    const tables = document.querySelectorAll('.table');
    const seats = document.querySelectorAll('.seat');
    const bookingDetailsBox = document.querySelector('.sl-ls .dt-box');
    const confirmButton = document.querySelector('.l-btn button');
    let selectedSeats = [];
    const pricePerSeat = 200; 

    const updateBookingDetails = () => {
        bookingDetailsBox.innerHTML = '';
        let totalPrice = 0;

        const tablesWithSeats = selectedSeats.reduce((acc, seat) => {
            if (!acc[seat.tableName]) {
                acc[seat.tableName] = {
                    seats: [],
                    count: 0,
                    price: 0
                };
            }
            acc[seat.tableName].seats.push(seat.seatId);
            acc[seat.tableName].count++;
            acc[seat.tableName].price += pricePerSeat;
            return acc;
        }, {});

        // Create and append a card for each table with selected seats
        for (const tableName in tablesWithSeats) {
            const tableCard = document.createElement('div');
            tableCard.classList.add('booked-table-card');
            tableCard.style.backgroundColor = 'white';
            tableCard.style.padding = '1rem';
            tableCard.style.marginBottom = '1rem';
            tableCard.style.borderRadius = '10px';
            tableCard.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            tableCard.style.position = 'relative';

            // Top section with Table Details and Logo/Brand Name
            const topDiv = document.createElement('div');
            topDiv.style.display = 'flex';
            topDiv.style.justifyContent = 'space-between';
            topDiv.style.alignItems = 'flex-start';

            // Left-side Table Details
            const tableDetails = document.createElement('div');
            tableDetails.innerHTML = `
                <h5 style="margin:0;">${tableName}</h5>
                <p style="margin:0; font-size:0.9rem; color:#666;">Seats: ${tablesWithSeats[tableName].seats}</p>
                <p style="margin:0.5rem 0 0 0; font-size:1.2rem; font-weight:bold;">₹${tablesWithSeats[tableName].price}</p>
            `;
            
            // Right-side Logo and Brand Name
            const brandInfo = document.createElement('div');
            brandInfo.style.width='9rem';
            brandInfo.style.margin='0 1rem 0 0';
            brandInfo.style.display = 'flex';
            brandInfo.style.alignItems = 'center';
            const logo = document.createElement('img');
            logo.src ="./images/57d80e534b7a29a7a6a184e260f0a6c6-removebg-preview 2 (1).png";
            logo.alt = 'Bhai Biryani Logo';
            logo.style.height = '4rem';
            const brandName = document.createElement('h4');
            brandName.textContent = 'Bhai Biryani';
            brandName.style.margin = '0 0 0 0.5rem';
            brandInfo.appendChild(logo);
            brandInfo.appendChild(brandName);

            topDiv.appendChild(tableDetails);
            topDiv.appendChild(brandInfo);
            
            // "Make a Payment" button
            const paymentButton = document.createElement('button');
            paymentButton.className='pbtnm'
            paymentButton.textContent = 'Make a Payment';
            paymentButton.style.width = '100%';
            paymentButton.style.padding = '0.5rem';
            paymentButton.style.marginTop = '1rem';
            paymentButton.style.backgroundColor = '#ffa60b'; 
            paymentButton.style.border = 'none';
            paymentButton.style.borderRadius = '5px';
            paymentButton.style.fontWeight = 'bold';
            paymentButton.style.cursor = 'pointer';

            tableCard.appendChild(topDiv);
            tableCard.appendChild(paymentButton);
            bookingDetailsBox.appendChild(tableCard);

            totalPrice += tablesWithSeats[tableName].price;
        }
        confirmButton.style.display = 'block';
    };

    // Function to toggle selection of a single seat
    const toggleSeat = (seat) => {
        const table = seat.closest('.table');
        const tableName = table.querySelector('.t-m').textContent;

        if (seat.classList.contains('rst') || seat.closest('.rst')) {
            return;
        }
        
        const seatId = seat.id;
        const isSelected = selectedSeats.some(s => s.seatId === seatId && s.tableName === tableName);

        if (isSelected) {
            selectedSeats = selectedSeats.filter(s => !(s.seatId === seatId && s.tableName === tableName));
            seat.style.backgroundColor = 'rgba(155, 238, 163, 1)';
        } else {
            selectedSeats.push({ seatId, tableName });
            seat.style.backgroundColor = 'rgba(49, 233, 67, 1)';
        }
    }; 

    // Add IDs to all seats
    seats.forEach((seat, index) => {
        seat.id = `seat-${index + 1}`;
    });

    // Add click event listener to each table container
    tables.forEach(table => {
        table.addEventListener('click', (event) => {
            if (event.target.classList.contains('seat')) {
                toggleSeat(event.target);
            } 
            updateBookingDetails();
        });
    });
    updateBookingDetails();
};


// search page
function searchpg(){
    root.innerHTML=`${navbar()},
   <div class="overall">
    <div class="search">
        <i class="fa fa-search search-icon"></i>
        <input type="text" placeholder="Search for foods">
    </div>

    <div class="orders-container">
    <div>
                <h2>Regular Orders</h2>
        <div class="regorder">
            <div class="item-grid">
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Curry" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
            </div>
        </div>
    </div>

        <div class="divider"></div>

        <div>
        <h2>Popular Orders</h2>
        <div class="poporder">
            <div class="item-grid">
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
                <div class="item-wrapper">
                    <img src="./images/dal.jpeg" alt="Popular" class="item-image-small">
                    <h5 class="item-name">Curry rice</h5>
                    <i class="fa fa-arrow-left arrow-icon-up" style="font-size:18px"></i>
                </div>
            </div>
        </div>
        </div>
    </div>
</div>
`
}

// payment page
function payment(){
    root.innerHTML=`<div class="container">
        <div class="header">
            <span class="back-arrow" Onclick="fatcpg()">&lt;</span>
            <span class="title">Payment</span>
        </div>
        
        <div class="payment-card">
            <div class="payment-section">
                <div class="upi-section">
                    <img src="./images/upi_logo_icon_169316.png" alt="">
                    <input type="text" placeholder="Enter UPI ID">
                </div>
            </div>

            <div class="payment-section">
                <details class="collapsible section-details">
                    <summary>
                        <div>Debit cards</div>
                        <span class="arrow">∨</span>
                    </summary>
                    <div class="content">
                        <div class="no-cards">No debit cards saved.</div>
                    </div>
                </details>
            </div>

            <div class="payment-section">
                <details class="collapsible section-details" open>
                    <summary>
                        <div>Credit cards</div>
                        <span class="arrow">∨</span>
                    </summary>
                    <div class="content">
                        <div class="card-list">
                            <div class="card-item-container" onclick="toggleRadio(this)">
                                <div class="card-item">
                                    <img src="./images/1490135018-mastercard_82253.png" alt="Mastercard Logo">
                                    <span class="card-number">XXXX XX73 8189</span>
                                </div>
                                <div class="custom-radio"></div>
                            </div>
                            <div class="card-item-container" onclick="toggleRadio(this)">
                                <div class="card-item">
                                    <img src="./images/1490135018-mastercard_82253.png" alt="Mastercard Logo">
                                    <span class="card-number">XXXX XX79 5743</span>
                                </div>
                                <div class="custom-radio active"></div>
                            </div>
                        </div>
                        <button class="add-card-btn">Add card +</button>
                    </div>
                </details>
            </div>

            <hr class="section-divider">
            
            <div class="payment-section">
                <div class="option-box">
                     Add new method +
                </div>
            </div>

            <hr class="section-divider">
            
            <div class="payment-section">
                <div class="option-box">
                    Cash on Delivery
                </div>
            </div>
            
            <button class="continue-button">Continue</button>
        </div>
    </div>`
}

// login page
function loginpg(){
    root.innerHTML=`${navbar()},
        <div class="lo-main">
            <div class="cont">
                <h1>Sign In/Sign Up</h1>
                <div>
                    <label for="">Please enter your mobile number</label>
                    <input id="num" type="number" placeholder="Enter here">
                </div>
                <button id="nxt" Onclick="otp()">NEXT</button>
                <button id="btn" >x</button>
            </div>
        </div>`

        let a=document.getElementById('btn')
        a.addEventListener('click',()=>{
            homepage()
        })
}

// otp page
function otp(){
    root.innerHTML=`${navbar()},
        <div class="cont">
            <div class="sy">
                <h4><span id="sbk"><</span>OTP Verification</h4>
            </div>
            <div class="num">
                <p>Please enter the 6-digit verification code sent to</p>
                <p id="dnum">+91 74824***76</p>
            </div>
            <div class="otpn">
                <div><input type="number"></div>
                <div><input type="number"></div>
                <div><input type="number"></div>
                <div><input type="number"></div>
                <div><input type="number"></div>
                <div><input type="number"></div>
            </div>
            <div class="btns">
                <p>Did not receive the OTP? <a href="#">Resend OTP?</a></p>
                <button Onclick="basicdt()">Verify and Proceed</button>
            </div>
        </div>` 

    let a=document.getElementById('sbk')
    a.addEventListener('click',loginpg)
}

// Basic details page
function basicdt(){
    root.innerHTML=`${navbar()}, <div class="dcont">
        <h2>Basic Details</h2>
        <div>
            <label for="">Name</label>
            <input type="text" placeholder="Enter your Name">
        </div>
        <div>
            <label for="">Email ID</label>
            <input type="email" placeholder="Enter Email ID">
            <p>We will be sending bills to this email</p>
        </div>
        <div>
            <button Onclick="basicverify()">Verify and Proceed</button>
            <p>By clicking on Continue you are agreeing our <a href="#">Terms&Condition</a></p>
        </div>
    </div>`
}

function basicverify(){
    confirm("Thank you! your details verify and proceeds")
    setTimeout(homepage,2000);
}

//map function
function map(){
    var addcart=document.createElement('div')
    root.appendChild(addcart)
    addcart.className="addcarts"
    addcart.innerHTML=` <div class=" maps bg-white">
        <button class="mapcancel">X</button>
        <h1>Enter Location</h1>
        <div class="map1 px-3">
            <button>Delivery</button>
            <button>Takeway</button>
        </div>
        <div class="map2">
            <input type="text" placeholder="Enter your area/locatlity"><br>
            <button>Detect Current Location</button> 
        </div>
        <div id="map">
             <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15551.652082866445!2d80.20121745541991!3d12.977414800000018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d5e36ddb3c7%3A0xcd32fb1cefff1480!2sSharief%20Bhai%20Biryani%20Velachery%20(Shawarma%4099%204-7pm)!5e0!3m2!1sen!2sin!4v1756738562858!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <div class="map3 ">
            <p class="mt-3">Note: Move the map marker to change the delivery location</p>
            <h4>Bhai Biryani,Velachery bypass road,Velachery</h4>
            <div>
                <button class="conbtn text-center" Onclick="confirm()">Confirm location</button>
            </div>
        </div>
    </div>`
    let cancelbt=document.querySelector('.mapcancel');
    cancelbt.addEventListener('click',()=>{
        return outsec();
    })
}

// confirm popup
function confirm(detail){
    root.innerHTML=""
    var mainroot1=document.createElement('div')
    root.appendChild(mainroot1)
    mainroot1.className="row detailbody"
    mainroot1.innerHTML=`${navbar()}
             <div class="popup">
                <img src="./images/removebg-preview.png" alt="">
                <h5>${detail}</h5>
            </div>                
        `
}