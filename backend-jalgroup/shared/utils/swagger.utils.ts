import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { CookieTypes, LanguageTypes } from '@shared/enums';

export function setupSwagger(app: INestApplication): void {
  const options = new DocumentBuilder()
    .setTitle('Barcelona.kg client Backend')
    .addServer('api/v1', 'Version 1 of the API')
    .addGlobalParameters({
      name: 'accept-language',
      in: 'header',
      description: 'Use lang: ru, en, ky',
      example: LanguageTypes.ru,
    })
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);
}

export const PASSWORD_WRONG_ERROR = 'password is not strong enough';
export const PASSWORD_EMPTY_ERROR = 'email should not be empty';
export const EMAIL_WRONG_ERROR = 'email must be an email';
export const EMAIL_EMPTY_ERROR = 'email should not be empty';
export const validationError = (...args: string[]) => ({
  statusCode: 400,
  message: args,
  error: 'Bad Request',
});

export const EXAMPLE_USER = {
  id: 3,
  createdAt: '2024-07-04T16:32:04.547Z',
  updatedAt: '2024-07-04T16:32:48.142Z',
  email: 'test@user.com',
  phone: null,
  name: 'Test',
  lastname: 'Test',
  status: 'active',
  providers: ['local'],
};

export const EXAMPLE_FUNDERS = {
  id: 123,
  name: 'Test Name 1',
  description: 'Test Desc 1',
  funder_type: 'barca-experience',
  photo: 'http://aws.com/banner/url',
  status: 'active',
  createdAt: '2023-10-19T07:14:29.886Z',
  updatedAt: '2023-10-19T07:14:29.886Z',
};

export const EXAMPLE_FINREPORTS = {
  title: 'Финансовый отчет за 2024 год',
  quarter_type: 'IV',
  finreport_type: 'pdf',
  url: 'http://aws.com/banner/url',
  year: 2024,
  id: 2,
  createdAt: '2024-05-12T11:24:04.834Z',
  updatedAt: '2024-05-12T11:24:04.834Z',
};

export const EXAMPLE_TRAINERS = {
  id: 123,
  firstname: 'Tom',
  lastname: 'Sample',
  description: 'Test Desc 1',
  trainer_type: 'bishkek',
  photo: 'http://aws.com/banner/url',
  experience: 2,
  country: 'spain',
  status: 'active',
  createdAt: '2023-10-17T11:20:29.044Z',
  updatedAt: '2023-10-17T11:20:29.044Z',
};

export const EXAMPLE_PRODUCTS = {
  id: 123,
  name: 'Product name 1',
  description: 'Product desc 1',
  images: ['http://aws.com/banner/url'],
  color: 'white',
  current_price: 1200,
  old_price: 1500,
  product_sex: 'men',
  category: {
    id: 10,
    createdAt: '2023-10-25T11:24:13.192Z',
    updatedAt: '2023-10-25T11:24:13.192Z',
    name: 'Name Example 1',
    description: 'Desc Example 1',
    image: 'https://aws.com/s3/bucket=0b1feApbeTO',
  },
  collection: {
    id: 3,
    createdAt: '2023-10-25T11:24:28.329Z',
    updatedAt: '2023-10-25T11:24:28.329Z',
    name: 'Name Example 2',
    description: 'Desc Example 1',
    image: 'https://aws.com/s3/bucket=0b1feApbeTO',
  },
  status: 'active',
  product_status: 'available',
  sold_amount: 0,
  createdAt: '2023-10-25T11:31:59.179Z',
  updatedAt: '2023-10-25T11:31:59.179Z',
};

export const EXAMPLE_PRODUCT_CATEGORIES = {
  id: 123,
  name: 'Name Example 1',
  description: 'Desc Example 1',
  image: 'https://aws.com/s3/bucket=0b1feApbeTO',
  createdAt: '2023-10-19T07:16:52.973Z',
  updatedAt: '2023-10-19T07:16:52.973Z',
};

export const EXAMPLE_PRODUCT_COLLECTIONS = {
  id: 123,
  name: 'Name Example 2',
  description: 'Desc Example 1',
  image: 'https://aws.com/s3/bucket=0b1feApbeTO',
  createdAt: '2023-10-25T11:24:28.329Z',
  updatedAt: '2023-10-25T11:24:28.329Z',
};

export const EXAMPLE_COMMENTS_REPLY = {
  id: 91,
  createdAt: '2023-10-25T09:13:07.825Z',
  updatedAt: '2023-10-25T09:13:07.825Z',
  text: 'Product desc 1',
  isEdited: false,
  author: {
    id: 1,
    createdAt: '2023-10-24T07:04:38.197Z',
    updatedAt: '2023-10-24T07:05:22.477Z',
    email: 'cherny.timur.rus@gmail.com',
    name: 'Timur',
    lastname: 'Cherny',
  },
  reply: {
    id: 2,
    createdAt: '2023-10-24T08:23:54.745Z',
    updatedAt: '2023-10-24T08:24:31.944Z',
    email: 'test@user.com',
    name: 'Vasy',
    lastname: 'Pupkin',
  },
};

export const EXAMPLE_COMMENTS = {
  id: 54,
  createdAt: '2023-10-25T09:13:07.825Z',
  updatedAt: '2023-10-25T09:13:07.825Z',
  text: 'Product desc 1',
  isEdited: true,
  author: {
    id: 1,
    createdAt: '2023-10-24T07:04:38.197Z',
    updatedAt: '2023-10-24T07:05:22.477Z',
    email: 'cherny.timur.rus@gmail.com',
    name: 'Timur',
    lastname: 'Cherny',
  },
  reply: null,
};

export const EXAMPLE_NEWS = {
  id: 'dce202a5-f342-4711-a6c9-5c56614e8aa1',
  title: 'New Title 1',
  description: 'Desc example 1',
  text: 'Text example 1',
  color: 'light',
  news_type: 'bishkek',
  images: null,
  banner: 'http://aws.com/banner/url',
  video: null,
  preview_path: null,
  createdAt: '2023-10-15T16:04:01.708Z',
  updatedAt: '2023-10-16T05:43:13.789Z',
};

export const EXAMPLE_MANAGEMENTS = {
  id: 123,
  firstname: 'Tom',
  lastname: 'Sample',
  description: 'Test Desc 1',
  trainer_type: 'bishkek',
  photo: 'http://aws.com/banner/url',
  status: 'active',
  createdAt: '2023-10-17T11:20:29.044Z',
  updatedAt: '2023-10-17T11:20:29.044Z',
};

export const EXAMPLE_PROJECTS = {
  id: 123,
  title: 'Project title 1',
  description: 'Project description 1',
  text: 'Project text 1',
  banner: 'http://aws.com/banner/url',
  images: ['http://aws.com/banner/url'],
  video: 'http://aws.com/banner/url',
  status: 'active',
  preview_path: null,
  createdAt: '2023-10-20T07:06:15.629Z',
  updatedAt: '2023-10-20T07:06:15.629Z',
};

export const EXAMPLE_MUSEUMS = {
  id: 123,
  title: 'Museum title 1',
  description: 'Museum description 1',
  text: 'Museum text 1',
  banner: 'http://aws.com/banner/url',
  images: ['http://aws.com/banner/url'],
  video: 'http://aws.com/banner/url',
  museum_type: 'bishkek',
  status: 'active',
  preview_path: null,
  createdAt: '2023-10-23T08:29:48.271Z',
  updatedAt: '2023-10-23T08:29:48.271Z',
};

export const EXAMPLE_QUESTION_ANSWERS = {
  id: 123,
  answer: 'Answer 1',
  question: 'Question 1',
  createdAt: '2023-10-23T08:29:48.271Z',
  updatedAt: '2023-10-23T08:29:48.271Z',
};

export const EXAMPLE_CAFES = {
  id: 123,
  title: 'Cafe title 1',
  description: 'Cafe description 1',
  text: 'Cafe text 1',
  banner: 'http://aws.com/banner/url',
  images: ['http://aws.com/banner/url'],
  video: 'http://aws.com/banner/url',
  cafe_type: 'bishkek',
  status: 'active',
  preview_path: null,
  createdAt: '2023-10-23T09:06:24.766Z',
  updatedAt: '2023-10-23T09:06:24.766Z',
};

export const EXAMPLE_CAMPS = {
  id: 123,
  title: 'Camp title 1',
  description: 'Camp description 1',
  text: 'Camp text 1',
  banner: 'http://aws.com/banner/url',
  images: ['http://aws.com/banner/url'],
  video: 'http://aws.com/banner/url',
  cafe_type: 'bishkek',
  status: 'active',
  preview_path: null,
  createdAt: '2023-10-23T09:06:24.766Z',
  updatedAt: '2023-10-23T09:06:24.766Z',
};

export const EXAMPLE_BANNERS = {
  id: 3,
  link: 'http://aws.com/banner/url',
  title: 'заголовок баннерда 1',
  banner: 'http://aws.com/banner/url',
  comment: null,
  createdAt: '2024-04-14T13:19:20.857Z',
  updatedAt: '2024-04-14T13:19:20.857Z',
  description: 'описание баннерда 1',
};

export const EXAMPLE_EXPERIENCE_MAINPAGES = {
  id: 2,
  createdAt: '2024-04-30T15:17:13.221Z',
  updatedAt: '2024-04-30T15:23:41.802Z',
  banners: [
    {
      id: 2,
      link: 'http://aws.com/banner/url',
      title: 'заголовок баннерда 192',
      banner: 'http://aws.com/banner/url',
      createdAt: '2024-04-27T13:50:36.897Z',
      updatedAt: '2024-04-27T13:50:36.897Z',
      description: 'описание баннерда 1',
    },
    {
      id: 2,
      link: 'http://aws.com/banner/url',
      title: 'заголовок баннерда 192',
      banner: 'http://aws.com/banner/url',
      createdAt: '2024-04-27T13:50:36.897Z',
      updatedAt: '2024-04-27T13:50:36.897Z',
      description: 'описание баннерда 1',
    },
    {
      id: 2,
      link: 'http://aws.com/banner/url',
      title: 'заголовок баннерда 192',
      banner: 'http://aws.com/banner/url',
      createdAt: '2024-04-27T13:50:36.897Z',
      updatedAt: '2024-04-27T13:50:36.897Z',
      description: 'описание баннерда 1',
    },
  ],
  videos: {
    id: 1,
    video: 'http://aws.com/banner/url',
    createdAt: '2024-04-27T13:51:05.393Z',
    updatedAt: '2024-04-27T13:51:05.393Z',
    preview_path: 'http://aws.com/banner/url',
  },
};

export const EXAMPLE_HOTELS = {
  id: 123,
  title: 'Hotel title 1',
  description: 'Hotel description 1',
  text: 'Hotel text 1',
  banner: 'http://aws.com/banner/url',
  images: ['http://aws.com/banner/url'],
  video: 'http://aws.com/banner/url',
  hotel_type: 'bishkek',
  status: 'active',
  preview_path: null,
  createdAt: '2023-10-23T09:29:50.887Z',
  updatedAt: '2023-10-23T09:29:50.887Z',
};

export const EXAMPLE_CLINICS = {
  id: 2,
  createdAt: '2024-05-05T09:41:37.278Z',
  updatedAt: '2024-05-05T09:41:37.278Z',
  title: 'Заголовок Отеля 1',
  description: 'Описание Отеля 1',
  text: 'Текст Отеля 1',
  clinic_type: 'bishkek',
  images: ['http://aws.com/banner/url'],
  banners: {
    id: 1,
    link: 'http://aws.com/banner/url',
    title: 'заголовок баннерда 19',
    banner: 'http://aws.com/banner/url',
    createdAt: '2024-04-27T13:50:34.592Z',
    updatedAt: '2024-04-27T13:50:34.592Z',
    description: 'описание баннерда 1',
  },
  videos: {
    id: 1,
    video: 'http://aws.com/banner/url',
    createdAt: '2024-04-27T13:51:05.393Z',
    updatedAt: '2024-04-27T13:51:05.393Z',
    preview_path: 'http://aws.com/banner/url',
  },
  service_items: [
    {
      id: 8,
      createdAt: '2024-05-05T09:41:37.273Z',
      updatedAt: '2024-05-05T09:41:37.278Z',
      title: 'Описание 1',
      description: 'Описание 1',
      text: 'Текст 1',
      banners: {
        id: 1,
        link: 'http://aws.com/banner/url',
        title: 'заголовок баннерда 19',
        banner: 'http://aws.com/banner/url',
        createdAt: '2024-04-27T13:50:34.592Z',
        updatedAt: '2024-04-27T13:50:34.592Z',
        description: 'описание баннерда 1',
      },
      cafe: null,
      hotel: null,
      mall: null,
      museum: null,
      school: null,
      camp: null,
      clinic: {
        id: 2,
        createdAt: '2024-05-05T09:41:37.278Z',
        updatedAt: '2024-05-05T09:41:37.278Z',
        title: 'Заголовок Отеля 1',
        description: 'Описание Отеля 1',
        text: 'Текст Отеля 1',
        clinic_type: 'bishkek',
        images: ['http://aws.com/banner/url'],
        banners: {
          id: 1,
          link: 'http://aws.com/banner/url',
          title: 'заголовок баннерда 19',
          banner: 'http://aws.com/banner/url',
          createdAt: '2024-04-27T13:50:34.592Z',
          updatedAt: '2024-04-27T13:50:34.592Z',
          description: 'описание баннерда 1',
        },
        videos: {
          id: 1,
          video: 'http://aws.com/banner/url',
          createdAt: '2024-04-27T13:51:05.393Z',
          updatedAt: '2024-04-27T13:51:05.393Z',
          preview_path: 'http://aws.com/banner/url',
        },
      },
    },
  ],
};

export const EXAMPLE_CHAMPIONSHIPS = {
  id: 1,
  createdAt: '2024-05-06T08:47:03.691Z',
  updatedAt: '2024-05-06T08:47:03.691Z',
  title: 'Заголовок Чемпионата 1',
  description: 'Описание Чемпионата 1',
  text: 'Текст Чемпионата 1',
  championship_type: 'bishkek',
  banners: [
    {
      id: 1,
      link: 'http://aws.com/banner/url',
      title: 'заголовок баннерда 19',
      banner: 'http://aws.com/banner/url',
      createdAt: '2024-05-06T08:46:33.438Z',
      updatedAt: '2024-05-06T08:46:33.438Z',
      description: 'описание баннерда 1',
    },
  ],
  videos: {
    id: 1,
    video: 'http://aws.com/banner/url',
    createdAt: '2024-05-06T08:46:55.856Z',
    updatedAt: '2024-05-06T08:46:55.856Z',
    preview_path: 'http://aws.com/banner/url',
  },
  service_items: [
    {
      id: 2,
      createdAt: '2024-05-06T08:47:03.680Z',
      updatedAt: '2024-05-06T08:47:03.691Z',
      title: 'Описание 1',
      description: 'Описание 1',
      text: 'Текст 1',
      banners: {
        id: 1,
        link: 'http://aws.com/banner/url',
        title: 'заголовок баннерда 19',
        banner: 'http://aws.com/banner/url',
        createdAt: '2024-05-06T08:46:33.438Z',
        updatedAt: '2024-05-06T08:46:33.438Z',
        description: 'описание баннерда 1',
      },
      cafe: null,
      hotel: null,
      mall: null,
      museum: null,
      school: null,
      camp: null,
      clinic: null,
      championship: {
        id: 1,
        createdAt: '2024-05-06T08:47:03.691Z',
        updatedAt: '2024-05-06T08:47:03.691Z',
        title: 'Заголовок Чемпионата 1',
        description: 'Описание Чемпионата 1',
        text: 'Текст Чемпионата 1',
        championship_type: 'bishkek',
        banners: [
          {
            id: 1,
            link: 'http://aws.com/banner/url',
            title: 'заголовок баннерда 19',
            banner: 'http://aws.com/banner/url',
            createdAt: '2024-05-06T08:46:33.438Z',
            updatedAt: '2024-05-06T08:46:33.438Z',
            description: 'описание баннерда 1',
          },
        ],
        videos: {
          id: 1,
          video: 'http://aws.com/banner/url',
          createdAt: '2024-05-06T08:46:55.856Z',
          updatedAt: '2024-05-06T08:46:55.856Z',
          preview_path: 'http://aws.com/banner/url',
        },
      },
    },
  ],
};

export const EXAMPLE_INFO_PAGES = {
  id: 123,
  title: 'Hotel title 1',
  description: 'Hotel description 1',
  text: 'Hotel text 1',
  images: ['http://aws.com/banner/url'],
  info_page_type: 'bishkek',
  createdAt: '2023-10-23T09:29:50.887Z',
  updatedAt: '2023-10-23T09:29:50.887Z',
};

export const EXAMPLE_KINDERGARTENS = {
  id: 123,
  title: 'Kindergarten title 1',
  description: 'Kindergarten description 1',
  text: 'Kindergarten text 1',
  banner: 'http://aws.com/banner/url',
  images: ['http://aws.com/banner/url'],
  video: 'http://aws.com/banner/url',
  kindergarten_type: 'bishkek',
  status: 'active',
  preview_path: null,
  createdAt: '2023-10-23T09:49:13.660Z',
  updatedAt: '2023-10-23T09:49:13.660Z',
};

export const EXAMPLE_MALLS = {
  id: 123,
  title: 'Mall title 1',
  description: 'Mall description 1',
  text: 'Mall text 1',
  banner: 'http://aws.com/banner/url',
  images: ['http://aws.com/banner/url'],
  video: 'http://aws.com/banner/url',
  mall_type: 'bishkek',
  status: 'active',
  preview_path: null,
  createdAt: '2023-10-23T10:03:54.782Z',
  updatedAt: '2023-10-23T10:03:54.782Z',
};

export const EXAMPLE_APPLICATIONS = {
  id: 123,
  email: 'veniamin.b01@gmail.com',
  username: 'testname',
  application_type: 'bishkek',
  phone: '996555120656',
  status: 'active',
  createdAt: '2023-10-24T11:45:31.117Z',
  updatedAt: '2023-10-24T11:45:31.117Z',
};

export const EXAMPLE_JALGROUP_APPLICATIONS = {
  id: 123,
  email: 'veniamin.b01@gmail.com',
  phone: '996555120656',
  name: 'Tom',
  lastname: 'Sample',
  text: 'Text Sample',
  status: 'active',
  createdAt: '2023-11-06T11:11:09.116Z',
  updatedAt: '2023-11-06T11:11:09.116Z',
};

export const EXAMPLE_SOCIAL_NETWORKS = {
  id: 123,
  title: 'Social Network title 1',
  url: 'http://aws.com/banner/url',
  social_network_type: 'instagram',
  status: 'active',
  createdAt: '2023-10-25T08:58:38.465Z',
  updatedAt: '2023-10-25T08:58:38.465Z',
};

export const EXAMPLE_ORDERS = {
  id: 10,
  createdAt: '2023-11-07T07:45:43.709Z',
  updatedAt: '2023-11-07T07:45:43.709Z',
  order_number: '43143708-2415',
  status: 'active',
  sub_status: 'checking',
  payment_method: null,
  shipping_method: 'pickup',
  cost: 2400,
  end_date: null,
  order_items: [
    {
      id: 36,
      createdAt: '2023-11-07T07:45:43.698Z',
      updatedAt: '2023-11-07T07:45:43.709Z',
      quantity: 2,
      true_price: 1200,
      size: 'XS',
      product: {
        id: 33,
        createdAt: '2023-11-02T10:58:58.536Z',
        updatedAt: '2023-11-02T10:58:58.536Z',
        name: {
          en: 'Product name 1',
          ky: 'Продукт Название 1',
          ru: 'Название Продукта 1',
        },
        description: {
          en: 'Product description 1',
          ky: 'Продукт описание 1',
          ru: 'Описание Продукта 1',
        },
        status: 'active',
        product_status: 'available',
        images: ['http://aws.com/banner/url'],
        sold_amount: 0,
        color: 'white',
        current_price: 1200,
        old_price: 1500,
        quantity: 0,
        product_sex: 'men',
      },
      order: {
        id: 10,
        createdAt: '2023-11-07T07:45:43.709Z',
        updatedAt: '2023-11-07T07:45:43.709Z',
        order_number: '43143708-2415',
        status: 'active',
        sub_status: 'checking',
        payment_method: null,
        shipping_method: 'pickup',
        cost: 2400,
        end_date: null,
      },
    },
  ],
  customer: {
    id: 2,
    createdAt: '2023-10-31T12:09:26.177Z',
    updatedAt: '2023-11-02T06:25:46.901Z',
    email: 'test@user.com',
    name: 'Test',
    lastname: 'Test',
    status: 'active',
  },
};

export const EXAMPLE_SHIPPING_ADDRESSES = {
  id: 1,
  createdAt: '2023-11-01T08:52:35.625Z',
  updatedAt: '2023-11-01T08:52:35.625Z',
  city: 'Bishkek',
  street: 'Tokombaeva',
  house: '4',
  apartment: null,
  order: {
    id: 3,
    createdAt: '2023-11-01T08:05:00.308Z',
    updatedAt: '2023-11-01T08:05:00.308Z',
    order_number: '25900308-5935',
    status: 'active',
    sub_status: 'checking',
    payment_method: null,
    shipping_method: 'pickup',
    cost: 2400,
    end_date: null,
    customer: {
      id: 2,
      createdAt: '2023-10-31T12:09:26.177Z',
      updatedAt: '2023-10-31T12:10:34.330Z',
      email: 'test@user.com',
      name: 'Test',
      lastname: 'Test',
      status: 'active',
    },
  },
};

export const EXAMPLE_VACANCIES = {
  title: {
    ru: 'Заголовок вакансии 1',
    en: 'Vacancy title 1',
    ky: 'Вакансиясы заголовок 1',
  },
  description: {
    ru: 'Описание вакансии 1',
    en: 'Vacancy description 1',
    ky: 'Вакансиясы описание 1',
  },
  work_conditions: {
    ru: 'Условия вакансии 1',
    en: 'Vacancy conditions 1',
    ky: 'Вакансиясы условие 1',
  },
  skills: {
    ru: 'Навыки вакансии 1',
    en: 'Vacancy skills 1',
    ky: 'Вакансиясы навыки 1',
  },
  vacancy_type: 'bishkek',
  experience: 'less-one',
  employment: 'full-time',
  work_type: 'remote',
  min_salary: 1000,
  max_salary: 2000,
  status: 'active',
  id: 3,
  createdAt: '2023-11-01T10:39:28.304Z',
  updatedAt: '2023-11-01T10:39:28.304Z',
};

export const EXAMPLE_ACTUAL_QUANTITY = {
  id: 1,
  size: 'XL',
  quantity: 5,
};

export const EXAMPLE_PROJECT_BLOCKS = {
  id: 123,
  block_name: 'B',
  images: ['https://aws.com/s3/bucket=0b1feApbeTO'],
  project: {
    id: 5,
    createdAt: '2023-12-05T11:02:19.618Z',
    updatedAt: '2023-12-05T11:02:19.618Z',
    title: {
      en: 'Project title 1',
      ky: 'Проект заголовок 1',
      ru: 'Заголовок Проекта 1',
    },
    description: {
      en: 'Project description 1',
      ky: 'Проект описание 1',
      ru: 'Описание Проекта 1',
    },
    text: {
      en: 'Project text 1',
      ky: 'Проект текст 1',
      ru: 'Текст Проекта 1',
    },
    status: 'active',
    type: 'brick',
    floor_amount: 12,
    images: ['http://aws.com/banner/url'],
    apartment_images: ['http://aws.com/banner/url'],
    banner: 'http://aws.com/banner/url',
    video: 'http://aws.com/banner/url',
    preview_path: null,
  },
  createdAt: '2023-12-05T13:21:40.913Z',
  updatedAt: '2023-12-05T13:21:40.913Z',
};

export const EXAMPLE_APARTMENTS = {
  id: 123,
  title: {
    ru: 'Заголовок Квартиры 1',
    en: 'Apartment title 1',
    ky: 'Квартира Заголовок 1',
  },
  area: 23.25,
  ceiling_heights: 2.95,
  apartment_amount: 3,
  floor: 3,
  year_completion: 2024,
  quarter_completion: 'II',
  plan: 'http://aws.com/banner/url',
  type: 'apartment',
  decoration: 'white-box',
  images: ['http://aws.com/banner/url'],
  project_block: {
    id: 5,
    createdAt: '2023-12-05T11:30:51.635Z',
    updatedAt: '2023-12-05T11:30:51.635Z',
    block_name: 'A',
    images: ['https://aws.com/s3/bucket=0b1feApbeTO'],
    project: {
      id: 5,
      createdAt: '2023-12-05T11:02:19.618Z',
      updatedAt: '2023-12-05T11:02:19.618Z',
      title: {
        en: 'Project title 1',
        ky: 'Проект заголовок 1',
        ru: 'Заголовок Проекта 1',
      },
      description: {
        en: 'Project description 1',
        ky: 'Проект описание 1',
        ru: 'Описание Проекта 1',
      },
      text: {
        en: 'Project text 1',
        ky: 'Проект текст 1',
        ru: 'Текст Проекта 1',
      },
      status: 'active',
      type: 'brick',
      floor_amount: 12,
      images: ['http://aws.com/banner/url'],
      apartment_images: ['http://aws.com/banner/url'],
      banner: 'http://aws.com/banner/url',
      video: 'http://aws.com/banner/url',
      preview_path: null,
    },
  },
  status: 'active',
  createdAt: '2023-12-05T12:18:42.903Z',
  updatedAt: '2023-12-05T12:18:42.903Z',
};

export const EXAMPLE_VACANCY_REPLIES = {
  id: 123,
  email: 'Name Example 2',
  cv: 'https://aws.com/s3/bucket=0b1feApbeTO',
  createdAt: '2023-10-25T11:24:28.329Z',
  updatedAt: '2023-10-25T11:24:28.329Z',
};

export const EXAMPLE_SCHOOLS = {
  id: 123,
  email: 'Name Example 2',
  cv: 'https://aws.com/s3/bucket=0b1feApbeTO',
  createdAt: '2023-10-25T11:24:28.329Z',
  updatedAt: '2023-10-25T11:24:28.329Z',
};

export const EXAMPLE_SERVICES = {
  service: {
    cafe: {
      id: 12,
      createdAt: '2024-04-24T09:26:18.505Z',
      updatedAt: '2024-04-24T09:26:18.505Z',
      title: 'Cafe title 1',
      description: 'Cafe description 1',
      text: 'Cafe text 1',
      cafe_type: 'bishkek',
      images: ['http://aws.com/banner/url'],
      banner: 'http://aws.com/banner/url',
      video: 'http://aws.com/banner/url',
      preview_path: null,
      service_items: [
        {
          id: 22,
          createdAt: '2024-04-24T09:26:18.494Z',
          updatedAt: '2024-04-24T09:26:18.505Z',
          title: 'Description 1',
          description: 'Description 1',
          text: 'Text 1',
          banner: 'http://aws.com/banner/url',
          cafe: {
            id: 12,
            createdAt: '2024-04-24T09:26:18.505Z',
            updatedAt: '2024-04-24T09:26:18.505Z',
            title: 'Cafe title 1',
            description: 'Cafe description 1',
            text: 'Cafe text 1',
            cafe_type: 'bishkek',
            images: ['http://aws.com/banner/url'],
            banner: 'http://aws.com/banner/url',
            video: 'http://aws.com/banner/url',
            preview_path: null,
          },
          hotel: null,
          mall: null,
          museum: null,
          school: null,
          camp: null,
        },
      ],
    },
    camp: {
      id: 2,
      createdAt: '2024-04-24T09:26:36.637Z',
      updatedAt: '2024-04-24T09:26:36.637Z',
      title: 'Hotel title 1',
      description: 'Hotel description 1',
      text: 'Hotel text 1',
      camp_type: 'bishkek',
      images: ['http://aws.com/banner/url'],
      banner: 'http://aws.com/banner/url',
      video: 'http://aws.com/banner/url',
      preview_path: null,
      service_items: [
        {
          id: 23,
          createdAt: '2024-04-24T09:26:36.634Z',
          updatedAt: '2024-04-24T09:26:36.637Z',
          title: 'Description 1',
          description: 'Description 1',
          text: 'Text 1',
          banner: 'http://aws.com/banner/url',
          cafe: null,
          hotel: null,
          mall: null,
          museum: null,
          school: null,
          camp: {
            id: 2,
            createdAt: '2024-04-24T09:26:36.637Z',
            updatedAt: '2024-04-24T09:26:36.637Z',
            title: 'Hotel title 1',
            description: 'Hotel description 1',
            text: 'Hotel text 1',
            camp_type: 'bishkek',
            images: ['http://aws.com/banner/url'],
            banner: 'http://aws.com/banner/url',
            video: 'http://aws.com/banner/url',
            preview_path: null,
          },
        },
      ],
    },
    museum: {
      id: 2,
      createdAt: '2024-04-24T09:26:58.815Z',
      updatedAt: '2024-04-24T09:26:58.815Z',
      title: 'Museum title 1',
      description: 'Museum description 1',
      text: 'Museum text 1',
      museum_type: 'bishkek',
      images: ['http://aws.com/banner/url'],
      banner: 'http://aws.com/banner/url',
      video: 'http://aws.com/banner/url',
      preview_path: null,
      service_items: [
        {
          id: 24,
          createdAt: '2024-04-24T09:26:58.812Z',
          updatedAt: '2024-04-24T09:26:58.815Z',
          title: 'Description 1',
          description: 'Description 1',
          text: 'Text 1',
          banner: 'http://aws.com/banner/url',
          cafe: null,
          hotel: null,
          mall: null,
          museum: {
            id: 2,
            createdAt: '2024-04-24T09:26:58.815Z',
            updatedAt: '2024-04-24T09:26:58.815Z',
            title: 'Museum title 1',
            description: 'Museum description 1',
            text: 'Museum text 1',
            museum_type: 'bishkek',
            images: ['http://aws.com/banner/url'],
            banner: 'http://aws.com/banner/url',
            video: 'http://aws.com/banner/url',
            preview_path: null,
          },
          school: null,
          camp: null,
        },
      ],
    },
  },
};

export const EXAMPLE_SCHOOL_MANAGEMENTS = {
  id: 123,
  firstname: 'Tom',
  lastname: 'Sample',
  description: {
    ru: 'Описание Руководителя 1',
    en: 'Manager description 1',
    ky: 'Руководитель описание 1',
  },
  management_type: 'director',
  photo: 'https://aws.com/banner/url',
  status: 'active',
  createdAt: '2023-10-26T13:02:19.452Z',
  updatedAt: '2023-10-26T13:02:19.452Z',
};

export const EXAMPLE_REPLY_READ = {
  comment: EXAMPLE_COMMENTS,
  read: true,
  createdAt: '2023-10-26T13:02:19.452Z',
  updatedAt: '2023-10-26T13:02:19.452Z',
};

export const EXAMPLE_REPLAY_COMMENT_ANSWER = {
  items: [EXAMPLE_REPLY_READ],
  amount: 1,
  unread: 1,
};

export const EXAMPLE_THE_PROJECT = {
  id: 1,
  createdAt: '2024-03-29T15:44:12.946Z',
  updatedAt: '2024-03-29T15:44:12.946Z',
  title: 'Title text',
  description: 'Description text',
  video: 'https://s3.barcelona.kg/prod/12312-123.mp4',
  resources: [
    {
      text: 'Текст ресурса 1',
      title: 'Заголовок ресурса 1',
      btn_link: 'https://aws.com/banner/url',
    },
  ],
  images: [
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
    'https://s3.barcelona.kg/prod/12312-123.mp4',
  ],
};

export const EXAMPLE_CONTACT = {
  id: 1,
  createdAt: '2024-04-25T13:19:34.241Z',
  updatedAt: '2024-04-25T13:19:34.241Z',
  title: 'Академия Барселона',
  adreses: 'Улица Пушкина, Дом калатушкина',
  type: 'academy',
  workingHours: [
    'По будням: с 9:00 до 18:00',
    'По выходным: не работает',
    'В праздничные дни: c 9:00 до 15:00',
  ],
  phone: '+996508619908',
  email: 'test@gmail.com',
  fax: '11111111',
  site: {
    title: 'Академия',
    url: 'https://academy.barcelona.kg/bishkek',
  },
  note: 'Дополнительная информация для справки',
};
