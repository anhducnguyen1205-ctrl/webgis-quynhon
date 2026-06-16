@import url("css/map.css");

@import url("css/search.css");

@import url("css/popup.css");

@import url("css/route.css");


*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}


body{

    font-family: Arial, sans-serif;

}


.container{

    display:flex;

    height:100vh;

}


.sidebar{

    width:350px;

    background:white;

    padding:20px;

    overflow:auto;

    box-shadow:0 0 10px rgba(0,0,0,.3);

    z-index:1000;

}


.sidebar h2{

    text-align:center;

    margin-bottom:20px;

}


#map{

    flex:1;

}