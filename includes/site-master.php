<?php

    $page = substr(basename($_SERVER['PHP_SELF']), 0, -4);

    if ($_SERVER['HTTP_HOST'] != 'localhost') {

        $baseurl = "http://herosolutions.com.pk/muqadsa/ams-construction/";

    } else {

        $baseurl = "http://localhost/ams-construction/";

    }

?>

<meta charset="utf-8">

<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">

<meta name="title" content="Home - ams-construction">
<meta name="description" content="">
<meta name="keywords" content="home, ams-construction">

<meta property="og:type" content="website">
<meta property="og:url" content="https://herosolutions.com.pk/muqadsa/ams-construction/">
<meta property="og:title" content="Home - ams-construction">
<meta property="og:description" content="">
<meta property="og:image" content="<?=$baseurl?>images/thumbnail.png">
<meta property="twitter:card" content="thumbnail">
<meta property="twitter:url" content="https://herosolutions.com.pk/muqadsa/ams-construction/">
<meta property="twitter:title" content="Home - ams-construction">
<meta property="twitter:description" content="">
<meta property="twitter:image" content="<?=$baseurl?>images/thumbnail.png">

<!-- Css files -->

<!-- CommonCss Css -->

<link type="text/css" rel="stylesheet" href="css/commonCss.css">

<!-- owl carousel -->

<link type="text/css" rel="stylesheet" href="css/owl.carousel.min.css">

<link type="text/css" rel="stylesheet" href="css/owl.theme.default.min.css">


<!-- Main Css -->

<link type="text/css" rel="stylesheet" href="css/main.css?v=37">

<!-- Media-Query Css -->

<link type="text/css" rel="stylesheet" href="css/responsive.css?v=37">


<!-- Favicon -->

<link type="image/png" rel="icon" href="images/fav.png">