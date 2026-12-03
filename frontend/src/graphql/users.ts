import { gql } from '@apollo/client';

export type User = {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
}

export const CREATE_USER = gql`
    mutation CreateUser($input: CreateUserInput!) {
        createUser(input: $input) {
            _id
            firstName
            lastName
            email
        }
    }
`;

export const LOGIN = gql`
    mutation Login($input: LoginInput!) {
        login(input: $input) {
            _id
            firstName
            lastName
            email
        }
    }
`;

export const GET_USER = gql`
    query GetUser($id: ID!) {
        user(id: $id) {
            _id
            firstName
            lastName
            email
        }
    }
`;
