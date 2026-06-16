function createPopup(place){

    return `

        <div class="popup-content">

            <h3>

                ${place.name}

            </h3>

            <hr>

            <p>

                <strong>Loại địa điểm:</strong>

                ${place.category}

            </p>

            <p>

                <strong>Địa chỉ:</strong>

                ${place.address}

            </p>

        </div>

    `;

}