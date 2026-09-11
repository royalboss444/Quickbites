const testFlow = async () => {
  const base = "http://localhost:8080/api";
  try {
    const regRes = await fetch(base + "/auth/register", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({name:"Test", email:"test@test.com", password:"password", phone:"12345"})
    });
    console.log("Register:", await regRes.text());
    
    const loginRes = await fetch(base + "/auth/login", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({email:"test@test.com", password:"password"})
    });
    const loginData = await loginRes.json();
    console.log("Login Token:", loginData.token ? "YES" : "NO");
    
    if(!loginData.token) return;
    
    // Attempt placing order
    const orderData = {
      restaurantId: 1, totalAmount: 199, deliveryName: "Test", deliveryPhone: "123", deliveryAddress: "Test", deliveryCity: "Test", deliveryPincode: "111", paymentMethod: "cod",
      items: [{menuItemId: 101, quantity: 1, price: 199}]
    };
    
    const orderRes = await fetch(base + "/orders/place-direct", {
      method: "POST", headers: {"Content-Type": "application/json", "Authorization": "Bearer " + loginData.token},
      body: JSON.stringify(orderData)
    });
    
    console.log("Order Status:", orderRes.status);
    console.log("Order Response body:", await orderRes.text());
    
  } catch(e) {
    console.error("Fetch Error:", e);
  }
};
testFlow();
