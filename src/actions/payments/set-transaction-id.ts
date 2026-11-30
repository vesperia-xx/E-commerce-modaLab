'use server';

import prisma from '@/lib/prisma';


export const setTransactionId = async( orderId: string, transactionId: string ) => {

  try {
    
    const order = await prisma.order.update({
      where: { id: orderId },
      data: { transactionId: transactionId }
    });

    if ( !order ) {
      return {
        ok:false,
        message: `No order was found for ${ orderId }`,
      }
    }

    return { ok: true }


  } catch (error) {
    
    console.log(error);

    return {
      ok: false,
      message: "We could not update the transaction ID"
    }

  }


}