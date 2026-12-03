import { gql } from '@apollo/client';

export type User = {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    createdAt?: string;
    updatedAt?: string;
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
            createdAt
            updatedAt
        }
    }
`;

export const UPDATE_USER = gql`
    mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
        updateUser(id: $id, input: $input) {
            _id
            firstName
            lastName
            email
        }
    }
`;

export const CHANGE_PASSWORD = gql`
    mutation ChangePassword($id: ID!, $input: ChangePasswordInput!) {
        changePassword(id: $id, input: $input) {
            _id
        }
    }
`;
