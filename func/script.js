 function ZomatoApp(OrderId,Ordername){
        // let enteredAmount=1000;
        let enteredOrderId="1234";
        let enteredOrdername="Sasi";

        if(enteredOrderId === OrderId && enteredOrdername === Ordername){
            console.log(`Delivery successfully completed - ${OrderId}`);
        }else{
            console.log("Ordername Not Found");
        }
    }

    function DeliveryPerson(callbacks){
        let trackOrderId = "1234";
        let trackOrdername = "Sasi";
        callbacks(trackOrderId,trackOrdername);
    }
DeliveryPerson(ZomatoApp);
alert(
    "Your order is successfully delivered"
);
