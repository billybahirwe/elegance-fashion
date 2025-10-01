// import "jsr:@supabase/functions-js/edge-runtime.d.ts";

// const ADMIN_EMAIL = 'billybillybahirwe@gmail.com';

// const corsHeaders = {
//   "Access-Control-Allow-Origin": "*",
//   "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
//   "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
// };

// Deno.serve(async (req: Request) => {
//   if (req.method === "OPTIONS") {
//     return new Response(null, {
//       status: 200,
//       headers: corsHeaders,
//     });
//   }

//   try {
//     const { type, data } = await req.json();

//     let subject = '';
//     let html = '';

//     switch (type) {
//       case 'new_order':
//         subject = `New Order: ${data.order_number}`;
//         html = `
//           <h2>New Order Received</h2>
//           <p><strong>Order Number:</strong> ${data.order_number}</p>
//           <p><strong>Customer:</strong> ${data.customer_name}</p>
//           <p><strong>Phone:</strong> ${data.customer_phone}</p>
//           <p><strong>Email:</strong> ${data.customer_email || 'N/A'}</p>
//           <p><strong>Product:</strong> ${data.product_name} (${data.product_sku})</p>
//           <p><strong>Quantity:</strong> ${data.quantity}</p>
//           <p><strong>Total:</strong> UGX ${data.total_ugx.toLocaleString()}</p>
//           <p><strong>Delivery:</strong> ${data.delivery_type}</p>
//           ${data.delivery_address ? `<p><strong>Address:</strong> ${data.delivery_address}</p>` : ''}
//           ${data.customer_note ? `<p><strong>Note:</strong> ${data.customer_note}</p>` : ''}
//           <p><strong>Payment Status:</strong> ${data.payment_status}</p>
//           <hr>
//           <p>View full details in the admin dashboard.</p>
//         `;
//         break;

//       case 'new_request':
//         subject = `New Product Request: ${data.title}`;
//         html = `
//           <h2>New Product Request</h2>
//           <p><strong>Customer:</strong> ${data.customer_name}</p>
//           <p><strong>Phone:</strong> ${data.customer_phone}</p>
//           <p><strong>Email:</strong> ${data.customer_email || 'N/A'}</p>
//           <p><strong>Product Title:</strong> ${data.title}</p>
//           <p><strong>Description:</strong> ${data.description}</p>
//           ${data.preferred_price_ugx ? `<p><strong>Budget:</strong> UGX ${data.preferred_price_ugx.toLocaleString()}</p>` : ''}
//           ${data.preferred_region ? `<p><strong>Region:</strong> ${data.preferred_region}</p>` : ''}
//           <hr>
//           <p>View full details in the admin dashboard.</p>
//         `;
//         break;

//       case 'new_report':
//         subject = `Delivery Issue Reported: Order ${data.order_number}`;
//         html = `
//           <h2>Delivery Issue Reported</h2>
//           <p><strong>Order Number:</strong> ${data.order_number}</p>
//           <p><strong>Issue Type:</strong> ${data.issue_type}</p>
//           <p><strong>Customer Phone:</strong> ${data.customer_phone}</p>
//           <p><strong>Description:</strong> ${data.description}</p>
//           <hr>
//           <p>View full details in the admin dashboard.</p>
//         `;
//         break;

//       default:
//         throw new Error('Invalid notification type');
//     }

//     console.log(`Notification: ${subject}`);
//     console.log(`To: ${ADMIN_EMAIL}`);
//     console.log(`Content: ${html}`);

//     return new Response(
//       JSON.stringify({
//         success: true,
//         message: 'Notification logged (email integration needed)'
//       }),
//       {
//         headers: {
//           ...corsHeaders,
//           'Content-Type': 'application/json',
//         },
//       },
//     );
//   } catch (error) {
//     console.error('Notification error:', error);
//     return new Response(
//       JSON.stringify({
//         success: false,
//         error: error.message
//       }),
//       {
//         status: 500,
//         headers: {
//           ...corsHeaders,
//           'Content-Type': 'application/json',
//         },
//       },
//     );
//   }
// });