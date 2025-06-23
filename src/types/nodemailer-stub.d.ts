declare module 'nodemailer-stub' {
  import { Transport } from 'nodemailer';
  
  interface StubTransport {
    stubTransport: Transport;
    interactsWith: {
      mail: Array<{
        from: string;
        to: string[];
        subject: string;
        text: string;
        html: string;
      }>;
      clear: () => void;
    };
  }

  const stubTransport: StubTransport;
  export = stubTransport;
}
