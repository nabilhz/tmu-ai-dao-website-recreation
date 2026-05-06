import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Member = {
    id : Principal;
    name : Text;
    role : Text;
    bio : Text;
    linkedin : Text;
    photoUrl : Text;
  };

  type ContactForm = {
    id : Text;
    firstName : Text;
    lastName : Text;
    email : Text;
    message : Text;
  };

  type Response = {
    success : Text;
    message : Text;
  };

  module Member {
    public func compare(member1 : Member, member2 : Member) : Order.Order {
      Text.compare(member1.name, member2.name);
    };

    public func compareByRole(member1 : Member, member2 : Member) : Order.Order {
      Text.compare(member1.role, member2.role);
    };

    public func compareByBio(member1 : Member, member2 : Member) : Order.Order {
      Text.compare(member1.bio, member2.bio);
    };
  };

  module ContactForm {
    public func compare(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Text.compare(form1.id, form2.id);
    };

    public func compareByLastName(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Text.compare(form1.lastName, form2.lastName);
    };

    public func compareByEmail(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Text.compare(form1.email, form2.email);
    };
  };

  let members = Map.empty<Principal, Member>();
  let contactForms = Map.empty<Text, ContactForm>();
  let newsletterSubscribers = List.empty<Text>();

  public shared ({ caller }) func addMember(name : Text, role : Text, bio : Text, linkedin : Text, photoUrl : Text) : async Response {
    let member : Member = {
      id = caller;
      name;
      role;
      bio;
      linkedin;
      photoUrl;
    };
    members.add(caller, member);
    {
      success = "Member added successfully";
      message = "Member " # name # " has been added.";
    };
  };

  public shared ({ caller }) func submitContactForm(firstName : Text, lastName : Text, email : Text, message : Text) : async Response {
    let id = email # "_" # firstName # lastName;
    let contactForm : ContactForm = {
      id;
      firstName;
      lastName;
      email;
      message;
    };
    contactForms.add(id, contactForm);
    {
      success = "Form submitted successfully";
      message = "Thank you for reaching out to us.";
    };
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text) : async Response {
    for (subscriber in newsletterSubscribers.values()) {
      if (subscriber == email) {
        return {
          success = "Already subscribed";
          message = "Your email is already subscribed to the newsletter.";
        };
      };
    };
    newsletterSubscribers.add(email);
    {
      success = "Subscription successful";
      message = "Thank you for subscribing to our newsletter.";
    };
  };

  public query ({ caller }) func getMember(id : Principal) : async Member {
    switch (members.get(id)) {
      case (null) { Runtime.trap("Member does not exist") };
      case (?member) { member };
    };
  };

  public query ({ caller }) func getAllMembers() : async [Member] {
    members.values().toArray().sort();
  };

  public query ({ caller }) func getMembersByRole() : async [Member] {
    members.values().toArray().sort(Member.compareByRole);
  };

  public query ({ caller }) func getContactForm(id : Text) : async ContactForm {
    switch (contactForms.get(id)) {
      case (null) { Runtime.trap("Contact form does not exist") };
      case (?contactForm) { contactForm };
    };
  };

  public query ({ caller }) func getAllContactForms() : async [ContactForm] {
    contactForms.values().toArray().sort();
  };

  public query ({ caller }) func getContactFormsByEmail() : async [ContactForm] {
    contactForms.values().toArray().sort(ContactForm.compareByEmail);
  };

  public query ({ caller }) func getAllNewsletterSubscribers() : async [Text] {
    newsletterSubscribers.toArray();
  };
};
