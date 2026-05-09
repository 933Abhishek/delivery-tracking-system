const API = 'http://localhost:5000';

const deliveryList =
    document.getElementById('deliveryList');

async function loadDeliveries() {

    const res =
        await fetch(`${API}/deliveries`);

    const data = await res.json();

    deliveryList.innerHTML = '';

    data.forEach((delivery) => {

        deliveryList.innerHTML += `

            <div class="delivery-card">

                <h3>${delivery.customerName}</h3>

                <p>${delivery.product}</p>

                <p>${delivery.address}</p>

                <p>Status: ${delivery.status}</p>

                <p>Order ID: ${delivery.orderId}</p>

                <button onclick="markDelivered(${delivery.id})">

                    Mark Delivered

                </button>

            </div>
        `;
    });
}

async function markDelivered(id) {

    await fetch(`${API}/update-status/${id}`, {

        method: 'PUT',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            status: 'Delivered'
        })
    });

    loadDeliveries();
}

loadDeliveries();