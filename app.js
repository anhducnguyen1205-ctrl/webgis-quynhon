<!DOCTYPE html>
<html lang="vi">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WebGIS Du lịch Quy Nhơn</title>

    <!-- Leaflet -->
    <link rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>

    <!-- CSS -->
    <link rel="stylesheet" href="style.css">

</head>

<body>

<div class="container">

    <!-- Sidebar -->
    <div class="sidebar">

        <h2>WEBGIS QUY NHƠN</h2>

        <!-- Search -->
        <div class="search-container">

            <input
                    type="text"
                    id="search-input"
                    placeholder="Tìm địa điểm du lịch..."
            >

            <div id="suggestions">

            </div>

        </div>


        <!-- Route -->
        <div class="route-container">

            <h3>Dẫn đường</h3>

            <label>Điểm xuất phát</label>

            <input
                    type="text"
                    id="start-input"
                    placeholder="Điểm xuất phát">

            <label>Điểm đến</label>

            <input
                    type="text"
                    id="end-input"
                    placeholder="Điểm đến">

            <button id="route-btn">

                Tìm đường

            </button>

        </div>


        <!-- Route info -->
        <div class="route-info">

            <h3>Thông tin đường đi</h3>

            <p>

                Khoảng cách:

                <span id="distance">

                    Chưa có

                </span>

            </p>

            <p>

                Thời gian:

                <span id="duration">

                    Chưa có

                </span>

            </p>

        </div>

    </div>


    <!-- Map -->
    <div id="map">

    </div>


</div>


<!-- Leaflet -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>


<!-- JS -->
<script src="js/api.js"></script>

<script src="js/map.js"></script>

<script src="js/layer.js"></script>

<script src="js/search.js"></script>

<script src="js/popup.js"></script>

<script src="js/routing.js"></script>

<script src="app.js"></script>

</body>

</html>