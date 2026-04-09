import { NextResponse } from "next/server";

export async function POST(request: Request) {

  const safeFallback = (

    city: string,

    service: string,

    demand: string,

    opportunity: string,

    reasons: string[] = []

  ) => {

    const reasonsText =

      reasons.length > 0 ? `، خاصة مع ${reasons.slice(0, 3).join("، ")}` : "";

    return `${service} في ${city} يبدو خيارًا مناسبًا، مع ${demand} في الطلب و${opportunity} لهذه الخدمة${reasonsText}.`;

  };

  try {

    const body = await request.json();

    const prompt = `

أنت مستشار فرص استثمارية ذكي متخصص في تحليل المدن في سلطنة عمان.

أعد صياغة النتيجة التالية بشكل احترافي ومقنع من جملة أو جملتين فقط، مناسب لعرض مشروع أمام لجنة تحكيم.

اذكر اسم المدينة واسم الخدمة مباشرة.

لا تستخدم markdown ولا نجوم ولا أقواس.

لا تكن عامًا، واستفد من الأسباب التالية.

لا تبدأ بجملة "تشير البيانات".

المدينة: ${body.city}

الخدمة: ${body.service}

مستوى الطلب: ${body.demand}

مستوى الفرصة: ${body.opportunity}

الأسباب: ${Array.isArray(body.reasons) ? body.reasons.join("، ") : ""}

اكتب التوصية النهائية فقط.

`;

    const response = await fetch(

      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          contents: [

            {

              parts: [

                {

                  text: prompt,

                },

              ],

            },

          ],

        }),

      }

    );

    const data = await response.json();

    const recommendation =

      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!recommendation) {

      return NextResponse.json({

        recommendation: safeFallback(

          body.city,

          body.service,

          body.demand,

          body.opportunity,

          body.reasons

        ),

        source: "fallback",

      });

    }

    return NextResponse.json({

      recommendation,

      source: "AI",

    });

  } catch (error) {

    const fallbackBody = await request

      .json()

      .catch(() => ({

        city: "هذه المنطقة",

        service: "هذه الخدمة",

        demand: "طلب مناسب",

        opportunity: "فرصة جيدة",

        reasons: [],

      }));

    return NextResponse.json({

      recommendation: safeFallback(

        fallbackBody.city,

        fallbackBody.service,

        fallbackBody.demand,

        fallbackBody.opportunity,

        fallbackBody.reasons

      ),

      source: "fallback",

    });

  }

}
 