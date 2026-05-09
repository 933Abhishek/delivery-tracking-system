const form = document.getElementById('deliveryForm');
const deliveryList = document.getElementById('deliveryList');

const API = '';

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const customerName =
        document.getElementById('customerName').value;

    const product =
        document.getElementById('product').value;

    const address =
        document.getElementById('address').value;

    await fetch(`${API}/create-delivery`, {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            customerName,
            product,
            address
        })
    });

    loadDeliveries();
});

async function loadDeliveries() {

    const res = await fetch(`${API}/deliveries`);

    const data = await res.json();

    deliveryList.innerHTML = '';

    data.forEach((delivery) => {

        deliveryList.innerHTML += `

            <div class="delivery-card">

                <h3>${delivery.customerName}</h3>

                <p>${delivery.product}</p>

                <p>${delivery.address}</p>

                <iframe
    width="100%"
    height="250"
    style="
        border-radius:10px;
        margin-top:10px;
    "
    src="
    https://maps.google.com/maps?q=${delivery.address}&output=embed
    ">
</iframe>

<button onclick="trackOrder('${delivery.address}')">

    Track Live Location

</button>

                <p>Status: ${delivery.status}</p>

                <p>Order ID: ${delivery.orderId}</p>

                <select onchange="updateStatus(${delivery.id}, this.value)">

                    <option value="Order Placed">
                        Order Placed
                    </option>

                    <option value="Picked Up">
                        Picked Up
                    </option>

                    <option value="Out for Delivery">
                        Out for Delivery
                    </option>

                    <option value="Delivered">
                        Delivered
                    </option>

                </select>

            </div>
        `;
    });
}

async function updateStatus(id, status) {

    await fetch(`${API}/update-status/${id}`, {

        method: 'PUT',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({ status })
    });

    loadDeliveries();
}

function searchDelivery() {

    const input = document
        .getElementById('searchInput')
        .value
        .toLowerCase();

    const cards = document.querySelectorAll('.delivery-card');

    cards.forEach((card) => {

        const text = card.innerText.toLowerCase();

        if (text.includes(input)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function trackOrder(address) {

    const mapUrl =
        `https://www.google.com/maps?q=${address}`;

    window.open(mapUrl, '_blank');
}