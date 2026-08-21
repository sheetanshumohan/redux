import React, { FC, memo } from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';
import errorsData from '../../data/errors.json';

type ErrorInfo = {
  title: string;
  description: string;
};

type ErrorsMap = Record<string, ErrorInfo>;

const errors: ErrorsMap = errorsData as ErrorsMap;

const ErrorsPage: FC = () => {
  const {
    siteConfig: { title: siteTitle },
  } = useDocusaurusContext();
  const { search } = useLocation();

  const queryParams = new URLSearchParams(search);
  const codeParam = queryParams.get('code')?.