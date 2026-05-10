<header class="ease">
    <div class="contain">
        <div class="logo ease">
            <a href="index.php">
                <img src="images/logo.png" alt="">
            </a>
        </div>
        <div class="toggle"><span></span></div>
        <nav class="ease">
            <ul id="nav">
                <li class="drop <?php if ($page == "") {
                                echo 'active';
                            } ?>">
                    <a href="about.php">About Us</a>
                    <ul class="sub">
                        <li><a href="#whoweare">Who are we</a></li>
                        <li><a href="#choose">Why choose us</a></li>
                        <li><a href="#service">Our Services</a></li>
                    </ul>
                </li>
                <li class="drop <?php if ($page == "") {
                                echo 'active';
                            } ?>">
                    <a href="Exterior-Renovations.php">Exterior Services</a>
                    <ul class="sub">
                        <li><a href="kitchen-baths.php">Kitchen/Baths</a></li>
                        <li><a href="basements.php">Basements</a></li>
                        <li><a href="painting.php">Painting</a></li>
                        <li><a href="flooring.php">Flooring</a></li>
                        <li><a href="minor-major-repairs.php">Minor/Major Repairs</a></li>
                    </ul>
                </li>
                <li class="drop <?php if ($page == "") {
                                echo 'active';
                            } ?>">
                    <a href="interior-renovation.php">Interior Services</a>
                    <ul class="sub">
                        <li><a href="windows-door.php">Windows/Doors</a></li>
                        <li><a href="siding.php">Siding</a></li>
                        <li><a href="roofing-gutters.php">Roofing/Gutters</a></li>
                        <li><a href="flooring.php">Flooring</a></li>

                    </ul>
                </li>
                <li class=" <?php if ($page == "") {
                                echo 'active';
                            } ?>">
                    <a href="project-managment.php">Property Management</a>
                </li>
            </ul>
            <ul id="cta">
                <li class="<?php if ($page == "contact") {
                                echo 'active';
                            } ?>">
                    <a href="contact.php" class="webBtn">Contact Us</a>
                </li>
            </ul>
        </nav>
        <div class="clearfix"></div>
    </div>
</header>
<!-- header -->