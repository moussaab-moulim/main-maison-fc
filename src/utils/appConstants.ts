export const instagramFeedEndpoint = (limit: number) =>{
    if (! process.env.INSTAGRAM_API) {
      return undefined
    }

    return `${process.env.INSTAGRAM_API}?limit=${limit}`;
}
  
