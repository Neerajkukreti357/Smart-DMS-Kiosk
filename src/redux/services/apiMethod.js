import { decryptPayload } from "../../helpers/commonFunctions";

export const Method = {
  GET(builder, url, header) {
    return builder.query({
      query: (body) => ({
        url: url,
        method: "GET",
        body: body,
        headers: header,
      }),
    });
  },
  POST(builder, url, header) {
    return builder.mutation({
      query: (body) => {
        // const body = decryptPayload(payload);
        return {
          url: url,
          method: "POST",
          body: body,
          headers: header,
          formData: true,
          // responseHandler: (response) => response.text(),
        };
      },
    });
  },

  PUT(builder, url, header) {
    return builder.mutation({
      query: (body) => ({
        url: url,
        method: "PUT",
        body: body,
        headers: header,
      }),
    });
  },
  DELETE(builder, url, header) {
    return builder.mutation({
      query: (body) => ({
        url: url,
        method: "DELETE",
        body: body,
        headers: header,
      }),
    });
  },

  DELETE_ROUTE(builder, url, header) {
    return builder.mutation({
      query: (id) => ({
        url: `${url}/${id}`, // Dynamically append the ID to the URL
        method: "DELETE",
        headers: header,
      }),
    });
  },

  GET_ID(builder, url, header) {
    return builder.mutation({
      query: (id) => {
        // const decrypted = decryptPayload(payload);

        return {
          url: `${url}/${id}`, // Dynamically append the ID to the URL
          method: "GET",
          headers: header,
          // responseHandler: (response) => response.text(),
        };
      },
    });
  },

  GET_LIST(builder, url, header) {
    return builder.mutation({
      query: ({ limit, offset, name }) => {
        // const decrypted = decryptPayload(payload);
        // const { limit, offset, name } = decrypted;
        return {
          url: `${url}?limit=${limit}&offset=${offset}&name=${name}`, // Dynamically append the offset and limit to the URL
          method: "GET",
          headers: header,
          // responseHandler: (response) => response.text(),
        };
      },
    });
  },

  POST_INFO(builder, url, header) {
    return builder.mutation({
      query: ({ name, machineLabel }) => {
        // const decrypted = decryptPayload(payload);
        return {
          // url: `${url}/${decrypted.name}`,
          url: `${url}/${name}`,
          method: "POST",
          // body: { machineLabel: decrypted.machineLabel },
          body: { machineLabel: machineLabel },
          headers: header,
          formData: true,
          // responseHandler: (response) => response.text(),
        };
      },
    });
  },
};
