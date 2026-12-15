import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { recordInquiry } from '@/lib/recordInquiry';
import { sendMailWithRetry } from '@/lib/sendMailWithRetry';

const FAILURE_MESSAGE = '문의 전송에 실패했습니다. 잠시 후 다시 시도하시거나 전화(031-717-1180) 또는 이메일(globe@globecorp.co.kr)로 연락해 주세요.';

const cleanHeader = (value: unknown, max = 160) => String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);

const escapeHtml = (value: unknown) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const name = cleanHeader(body.name, 80);
        const email = cleanHeader(body.email, 200).toLowerCase();
        const company = cleanHeader(body.company, 120);
        const jobTitle = cleanHeader(body.jobTitle, 120);
        const phone = cleanHeader(body.phone, 80);
        const inquiryType = cleanHeader(body.inquiryType, 80);
        const productInterest = cleanHeader(body.productInterest, 120);
        const message = String(body.message ?? '').trim().slice(0, 5000);

        if (!name || !company || !email || !isEmail(email) || !message) {
            return NextResponse.json({ error: '필수 문의 정보를 확인해주세요.' }, { status: 400 });
        }

        // 회사 대시보드에도 한 부 남긴다. 메일이 실패하거나 메일 설정이 비어도 남겨서 문의를 잃지 않게 하고,
        // 대시보드가 실패해도 방문자에게 보이는 결과는 메일 결과만 따른다(recordInquiry는 예외를 던지지 않는다).
        const leaveCopy = (mailSent: boolean) => recordInquiry({
            site: 'globe', name, company, jobTitle, email, phone, inquiryType, productInterest, message, mailSent,
        });

        // Check if nodemailer options are set
        if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
            console.error("Missing SMTP environment variables");
            await leaveCopy(false);
            return NextResponse.json({ error: FAILURE_MESSAGE }, { status: 500 });
        }

        const port = Number(process.env.SMTP_PORT) || 587;

        // Clean up password (remove spaces and quotes if present)
        const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '').replace(/"/g, '') || '';

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: port,
            secure: port === 465, // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: smtpPass,
            },
            // 서버가 응답하지 않을 때 오래 붙잡혀 있지 않게 한다(다시 보내기 1번을 포함해도 1분 안팎).
            connectionTimeout: 10_000,
            greetingTimeout: 10_000,
            socketTimeout: 20_000,
        });

        const configuredReceivers = (process.env.CONTACT_RECEIVER_EMAIL || "globe@globecorp.co.kr")
            .split(/[;,]/)
            .map((address) => address.trim())
            .filter(Boolean);
        // 추가로 받을 주소는 코드가 아니라 Vercel 설정(CONTACT_EXTRA_RECEIVERS)에 둡니다. 공개 저장소에 주소를 남기지 않기 위해서입니다.
        const extraReceivers = (process.env.CONTACT_EXTRA_RECEIVERS || "")
            .split(/[;,]/)
            .map((address) => address.trim())
            .filter(Boolean);
        const receiverEmails = Array.from(new Set([
            ...configuredReceivers,
            ...extraReceivers,
        ]));

        const smtpUser = process.env.SMTP_USER;
        const replyTo = `"${name.replace(/"/g, '')}" <${email}>`;
        const subjectParts = ['홈페이지 문의', inquiryType, company].filter(Boolean);

        // 발신 주소와 표시 이름을 인증된 사내 계정으로 고정합니다.
        // 문의자의 주소는 Reply-To에만 넣어 SPF/DKIM 정렬이 깨지지 않게 합니다.
        const mailOptions = {
            from: `"GLOBE 홈페이지 문의" <${smtpUser}>`,
            sender: smtpUser,
            replyTo,
            to: receiverEmails,
            envelope: { from: smtpUser, to: receiverEmails },
            subject: `[${subjectParts.join(' · ')}]`,
            headers: {
                'X-GLOBE-Source': 'www.globecorp.co.kr/contact',
                'X-Auto-Response-Suppress': 'All',
            },
            text: [
                'GLOBE 홈페이지에서 새로운 문의가 접수되었습니다.',
                '',
                `이름: ${name}`,
                `회사 / 기관: ${company}`,
                `직책: ${jobTitle || '-'}`,
                `이메일: ${email}`,
                `전화번호: ${phone || '-'}`,
                `문의 종류: ${inquiryType || '-'}`,
                `관심 제품: ${productInterest || '-'}`,
                '',
                '문의 내용:',
                message,
                '',
                '이 메일은 www.globecorp.co.kr 문의 양식에서 자동 발송되었습니다.',
            ].join('\n'),
            html: `
                <div style="font-family:Arial,'Noto Sans KR',sans-serif;max-width:680px;margin:0 auto;color:#18232d;line-height:1.65">
                    <h2 style="margin:0 0 24px;padding-bottom:14px;border-bottom:2px solid #143e57">GLOBE 홈페이지 문의</h2>
                    <table style="width:100%;border-collapse:collapse;font-size:14px">
                        <tbody>
                            <tr><th style="width:120px;padding:8px;text-align:left;background:#f2f6f7">이름</th><td style="padding:8px">${escapeHtml(name)}</td></tr>
                            <tr><th style="padding:8px;text-align:left;background:#f2f6f7">회사 / 기관</th><td style="padding:8px">${escapeHtml(company)}</td></tr>
                            <tr><th style="padding:8px;text-align:left;background:#f2f6f7">직책</th><td style="padding:8px">${escapeHtml(jobTitle || '-')}</td></tr>
                            <tr><th style="padding:8px;text-align:left;background:#f2f6f7">이메일</th><td style="padding:8px">${escapeHtml(email)}</td></tr>
                            <tr><th style="padding:8px;text-align:left;background:#f2f6f7">전화번호</th><td style="padding:8px">${escapeHtml(phone || '-')}</td></tr>
                            <tr><th style="padding:8px;text-align:left;background:#f2f6f7">문의 종류</th><td style="padding:8px">${escapeHtml(inquiryType || '-')}</td></tr>
                            <tr><th style="padding:8px;text-align:left;background:#f2f6f7">관심 제품</th><td style="padding:8px">${escapeHtml(productInterest || '-')}</td></tr>
                        </tbody>
                    </table>
                    <h3 style="margin:26px 0 8px">문의 내용</h3>
                    <div style="padding:16px;border:1px solid #dce6e9;border-radius:6px;background:#f8fafb;white-space:pre-wrap">${escapeHtml(message)}</div>
                    <p style="margin-top:24px;color:#6b7f8a;font-size:12px">이 메일은 www.globecorp.co.kr 문의 양식에서 자동 발송되었습니다.</p>
                </div>
            `,
        };

        // 로그인은 발송할 때 한 번만 한다. 예전에는 연결 점검(verify)으로 한 번 더 로그인해서 하이웍스가 두 번째 로그인을 거절할 때가 있었다.
        let mailSent = false;
        try {
            await sendMailWithRetry(() => transporter.sendMail(mailOptions), {
                onRetry: (error) => console.warn("Mail send failed, retrying once:", error),
            });
            mailSent = true;
        } catch (error) {
            console.error("Error sending email:", error);
        }

        await leaveCopy(mailSent);

        if (!mailSent) {
            return NextResponse.json({ error: FAILURE_MESSAGE }, { status: 500 });
        }
        return NextResponse.json({ success: true, message: "Email sent successfully!" });
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json(
            { error: FAILURE_MESSAGE },
            { status: 500 }
        );
    }
}
