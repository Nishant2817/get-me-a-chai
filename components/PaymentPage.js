"use client";
import React, { useState, useEffect } from "react";
import Script from "next/script";
import Image from "next/image";
import { fetchuser, fetchpayments, initiate } from "@/actions/useractions";
import { useSearchParams } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bounce } from "react-toastify";
import { useRouter} from "next/navigation"

const PaymentPage = ({ username }) => {

  const [paymentform, setPaymentform] = useState({
    name: "",
    message: "",
    amount: "",
  });
  const [currentUser, setCurrentUser] = useState({});
  const [payments, setPayments] = useState([]);
  const searchParams = useSearchParams();
  const router = useRouter()

  useEffect(() => {
    const getData = async () => {
      let u = await fetchuser(username);
      setCurrentUser(u);
      let dbpayments = await fetchpayments(username);
      setPayments(dbpayments);
    };
    getData();
  }, [username]);

  useEffect(() => {
    if (searchParams.get("paymentdone") == "true") {
      toast("Thanks for donation", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      router.push(`/${username}`)
    }
  }, [searchParams, router, username]);

  const handleChange = (e) => {
    setPaymentform({ ...paymentform, [e.target.name]: e.target.value });
  };

  const pay = async (amount) => {
    // Get the order ID
    let a = await initiate(amount, username, paymentform);

    const orderId = a.id;
    const options = {
      key: process.env.NEXT_PUBLIC_KEY_ID,
      amount: amount,
      currency: "INR",
      name: "Get Me A Chai",
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: orderId,
      callback_url: `${process.env.NEXT_PUBLIC_URL || "http://localhost:3000"}/api/razorpay`,
      prefill: {
        name: "Gaurav Kumar",
        email: "gaurav.kumar@example.com",
        contact: "+919876543210",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };
    const rzp1 = new Razorpay(options);
    rzp1.open();
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

      <div className="cover w-full bg-red-50 relative">
        <div className="relative w-full h-48 md:h-[350px]">
          <Image
            className="object-cover shadow-blue-700 shadow-sm"
            src={
              currentUser.coverpic ||
              "https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/20.gif?token-hash=u32ZF5w1MzDy1bYQ0JoBKhg4xI0ZojaHC0ocYAvjwUI%3D&token-time=1775260800"
            }
            alt="cover picture"
            fill
            unoptimized
          />
        </div>
        <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-[110px] h-[110px] border-white border-4 rounded-full overflow-hidden">
          <Image
            className="w-full h-full object-cover"
            src={
              currentUser.profilepic ||
              "https://i.natgeofe.com/n/548467d8-c5f1-4551-9f58-6817a8d2c45e/NationalGeographic_2572187_16x9.jpg?w=1200"
            }
            alt="profile picture"
            width={110}
            height={110}
            unoptimized
          />
        </div>
      </div>
      <div className="info flex justify-center items-center my-16 flex-col gap-2 mb-32">
        <div className="font-bold text-lg">
          @{username}
          </div>
        <div className="text-slate-400">Lets help {username} get a chai</div>
        <div className="text-slate-400">
          {payments.length} Payments . ₹{payments.reduce((a,b)=> a+b.amount, 0)}
        </div>
        <div className="payment flex gap-3 w-[80%] mt-11 flex-col md:flex-row">
          <div className="supporters  w-full md:w-1/2 bg-slate-900 rounded-lg text-white p-10">
            {/* show list of all supporters as a leaderboard */}
            <h2 className="text-2xl font-bold  my-5">   Top 10 Supporters</h2>
            <ul className="mx-5 text-lg">
              {payments.length === 0 && <li>No payments yet</li>}
              {payments.map((p, i) => {
                return (
                  <li key={i} className="my-4 flex gap-2 item-center">
                    <Image width={33} height={33} src="/avatar.gif" alt="user avatar" />
                    <span>
                      {p.name} donated{" "}
                      <span className="font-bold">₹{p.amount} </span> with a
                      message &quot;{p.message}&quot;
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="makePayments w-full md:1w-1/2 bg-slate-900 rounded-lg text-white p-10">
            <h2 className="text-2xl font-bold  my-5">Make a Payment</h2>
            <div className="flex gap-2 flex-col">
              <div>
                <input
                  onChange={handleChange}
                  value={paymentform.name}
                  name="name"
                  type="text"
                  className="w-full p-3 rounded-lg bg-slate-800"
                  placeholder="Enter Name"
                />
              </div>
              <input
                onChange={handleChange}
                value={paymentform.message}
                name="message"
                type="text"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Message"
              />
              <input
                onChange={handleChange}
                value={paymentform.amount}
                name="amount"
                type="text"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Amount"
              />
              <button
                onClick={() => pay(Number.parseInt(paymentform.amount) * 100)}
                type="button"
                className="text-white bg-gradient-to-br from-purple-900 to-blue-800 hover:bg-gradient-to-bl focus:ring-4 
            focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 disabled:bg-slate-600  disabled:from-purple-100"
                disabled={
                  paymentform.name.length < 3 || paymentform.message.length < 4 || paymentform.amount.length < 1
                }
              >
                Pay
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-2 mt-5">
              <button
                className="bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(1000)}
              >
                {" "}
                Pay ₹10
              </button>
              <button
                className="bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(2000)}
              >
                {" "}
                Pay ₹20
              </button>
              <button
                className="bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(3000)}
              >
                {" "}
                Pay ₹30
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
