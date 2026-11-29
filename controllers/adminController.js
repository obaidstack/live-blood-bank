import User from "../models/userModel.js";

export const getDonarList = async (req, res) => {
  try {
    const donarData = await User.find({ role: 'donar' }).sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: 'Donar list fetched successfully.',
      totalCount: donarData.length,
      donarData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in donar list API.',
      error
    });
  }
};

export const getHospitalList = async (req, res) => {
  try {
    const hospitalData = await User.find({ role: 'hospital' }).sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: 'Hospital list fetched successfully.',
      totalCount: hospitalData.length,
      hospitalData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in hospital list API.',
      error
    });
  }
};

export const getOrganisationList = async (req, res) => {
  try {
    const organisationData = await User.find({ role: 'organisation' }).sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: 'Organisation list fetched successfully.',
      totalCount: organisationData.length,
      organisationData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in organisation list API.',
      error
    });
  }
};

export const delUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    return res.status(200).send({
      success: true,
      message: `${user?.role?.toUpperCase()} deleted successfully.`,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in delete API.',
      error
    });
  }
};
