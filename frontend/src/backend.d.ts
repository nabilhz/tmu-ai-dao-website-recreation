import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Member {
    id: Principal;
    bio: string;
    linkedin: string;
    name: string;
    role: string;
    photoUrl: string;
}
export interface Response {
    message: string;
    success: string;
}
export interface ContactForm {
    id: string;
    email: string;
    message: string;
    lastName: string;
    firstName: string;
}
export interface backendInterface {
    addMember(name: string, role: string, bio: string, linkedin: string, photoUrl: string): Promise<Response>;
    getAllContactForms(): Promise<Array<ContactForm>>;
    getAllMembers(): Promise<Array<Member>>;
    getAllNewsletterSubscribers(): Promise<Array<string>>;
    getContactForm(id: string): Promise<ContactForm>;
    getContactFormsByEmail(): Promise<Array<ContactForm>>;
    getMember(id: Principal): Promise<Member>;
    getMembersByRole(): Promise<Array<Member>>;
    submitContactForm(firstName: string, lastName: string, email: string, message: string): Promise<Response>;
    subscribeNewsletter(email: string): Promise<Response>;
}
